"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { DiamondField } from "@/components/DiamondField";
import { PhaseOptionPanel } from "@/components/PhaseOptionPanel";
import { ProgressionButton } from "@/components/ProgressionButton";
import { CameraPermissionDialog } from "@/components/CameraPermissionDialog";
import { CameraTips } from "@/components/CameraTips";
import { TakePictureButton } from "@/components/TakePictureButton";
import { TIMINGS, checkReducedMotion } from "@/lib/animations";
import { saveDemographics } from "@/lib/demographicsStorage";
import { submitPhaseTwo } from "@/lib/skinstricApi";
import { armProgressionEntrance } from "@/lib/progressionEntrance";
import { useProgressionEntrance } from "@/hooks/useProgressionEntrance";
import styles from "./page.module.css";

type Stage = "select" | "loading" | "camera" | "preparing";
type Source = "camera" | "gallery";

const PREPARE_DIAMOND_SIZE = 280;

const Upload = () => {
  const router = useRouter();
  const enter = useProgressionEntrance();
  const [selectEnter, setSelectEnter] = useState(enter);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const galleryUrlRef = useRef<string | null>(null);
  const sourceRef = useRef<Source>("camera");
  const timersRef = useRef<number[]>([]);

  const [stage, setStage] = useState<Stage>("select");
  const [source, setSource] = useState<Source>("camera");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [annotationHidden, setAnnotationHidden] = useState(false);
  const [expanding, setExpanding] = useState(false);
  const [loadingTextVisible, setLoadingTextVisible] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);
  const [captured, setCaptured] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  const revokeGalleryUrl = () => {
    if (galleryUrlRef.current) {
      URL.revokeObjectURL(galleryUrlRef.current);
      galleryUrlRef.current = null;
    }
  };

  const resetToSelect = () => {
    clearTimers();
    stopStream();
    revokeGalleryUrl();
    setCaptured(null);
    setPreviewReady(false);
    setLoadingTextVisible(false);
    setExpanding(false);
    setAnnotationHidden(false);
    setDialogOpen(false);
    setSource("camera");
    sourceRef.current = "camera";
    setStage("select");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  useLayoutEffect(() => {
    document.body.dataset.upload = stage;

    return () => {
      delete document.body.dataset.upload;
    };
  }, [stage]);

  useEffect(() => {
    return () => {
      clearTimers();
      stopStream();
      revokeGalleryUrl();
    };
  }, []);

  useEffect(() => {
    if (stage !== "camera") {
      setPreviewReady(false);
      return;
    }

    let cancelled = false;
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (!cancelled) setPreviewReady(true);
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(id);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "camera" || source !== "camera" || !streamRef.current || !videoRef.current || captured) {
      return;
    }

    const video = videoRef.current;
    video.srcObject = streamRef.current;
    video.play().catch((err) => console.error(err));
  }, [stage, source, captured]);

  const requestCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const enterLoading = () => {
    setSource("camera");
    sourceRef.current = "camera";
    setStage("loading");
    setAnnotationHidden(true);
    setLoadingTextVisible(false);
    setExpanding(false);
    setPreviewReady(false);
    revokeGalleryUrl();
    setCaptured(null);

    const reduced = checkReducedMotion();
    const { annotationFade, expand, textFade, loader } = TIMINGS.upload;

    if (reduced) {
      setExpanding(true);
      setLoadingTextVisible(true);
      schedule(() => setStage("camera"), loader);
      return;
    }

    schedule(() => setExpanding(true), annotationFade);
    schedule(() => setLoadingTextVisible(true), annotationFade + expand);
    schedule(() => setStage("camera"), Math.max(loader, annotationFade + expand + textFade));
  };

  const handleAllow = () => {
    setDialogOpen(false);
    requestCamera().then((ok) => {
      if (!ok) return;
      enterLoading();
    });
  };

  const handleDeny = () => setDialogOpen(false);

  const handleShutterClick = () => {
    if (stage !== "select") return;
    setDialogOpen(true);
  };

  const handleGalleryClick = () => {
    if (stage !== "select") return;
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    revokeGalleryUrl();
    const url = URL.createObjectURL(file);
    galleryUrlRef.current = url;
    setCaptured(url);
    setSource("gallery");
    sourceRef.current = "gallery";
    setStage("camera");
  };

  const handleTakePicture = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0);

    setCaptured(canvas.toDataURL("image/jpeg"));
  };

  const handleActionClick = () => {
    if (!captured) {
      handleTakePicture();
      return;
    }

    if (source === "gallery") {
      if (fileInputRef.current) fileInputRef.current.value = "";
      fileInputRef.current?.click();
      return;
    }

    setCaptured(null);
  };

  const toDataUrl = async (src: string): Promise<string> => {
    if (src.startsWith("data:")) return src;
    const blob = await fetch(src).then((res) => res.blob());
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleProceed = () => {
    if (!captured || submitting) return;
    setSubmitting(true);
    setStage("preparing");

    const minWait = new Promise<void>((resolve) => {
      schedule(resolve, checkReducedMotion() ? 0 : TIMINGS.upload.loader);
    });

    toDataUrl(captured)
      .then((image) => Promise.all([submitPhaseTwo(image), minWait]))
      .then(([res]) => {
        saveDemographics(res.data);
        armProgressionEntrance();
        router.push("/analysis-hub");
      })
      .catch((err) => {
        console.error(err);
        setSubmitting(false);
        setStage("camera");
      });
  };

  const selecting = stage === "select";
  const loading = stage === "loading";
  const camera = stage === "camera";
  const preparing = stage === "preparing";
  const ready = Boolean(captured);

  useEffect(() => {
    if (!selecting) setSelectEnter(false);
  }, [selecting]);

  const actionLabel = !ready
    ? "Take Picture"
    : source === "gallery"
      ? "Use a Different Image"
      : "Retake";
  const actionIcon = !ready ? "camera" : source === "gallery" ? "gallery" : "retake";

  return (
    <main className="relative flex min-h-full flex-1 flex-col">
      <input
        ref={fileInputRef}
        className={styles.fileInput}
        type="file"
        accept="image/*"
        aria-label="Choose image from gallery"
        onChange={handleFileChange}
      />

      {(selecting || loading) && (
        <div className={`${styles.split} ${expanding ? styles.expandCamera : ""}`}>
          <div className={`${styles.half} ${styles.halfCamera}`}>
            <PhaseOptionPanel
              icon="shutter"
              onClick={selecting ? handleShutterClick : undefined}
              hideAnnotation={annotationHidden}
            >
              <CameraPermissionDialog open={dialogOpen} onAllow={handleAllow} onDeny={handleDeny} />
            </PhaseOptionPanel>

            {loading && (
              <p className={`${styles.loadingStatus} ${loadingTextVisible ? styles.loadingStatusVisible : ""}`}>
                Setting up camera ...
              </p>
            )}
          </div>

          <div className={`${styles.half} ${styles.halfGallery}`}>
            <PhaseOptionPanel
              icon="gallery"
              onClick={selecting ? handleGalleryClick : undefined}
              hideAnnotation={annotationHidden}
            />
          </div>
        </div>
      )}

      {(loading || camera) && !ready && (
        <div
          className={`${styles.tipsSlot} ${camera ? styles.tipsSlotCamera : styles.tipsSlotLoading}`}
        >
          <CameraTips
            variant={camera ? "light" : "dark"}
            visible={loadingTextVisible || camera}
          />
        </div>
      )}

      {camera && ready && (
        <p
          className={`${styles.greatShot} ${previewReady ? styles.greatShotVisible : ""}`}
          aria-live="polite"
        >
          Great Shot!
        </p>
      )}

      {camera && (
        <div className={styles.preview}>
          {captured ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={captured} alt="Selected preview" className={styles.previewImage} />
          ) : source === "camera" ? (
            <video ref={videoRef} className={styles.previewVideo} autoPlay playsInline muted />
          ) : null}

          {(source === "camera" || ready) && (
            <TakePictureButton
              visible={previewReady}
              label={actionLabel}
              icon={actionIcon}
              onClick={handleActionClick}
            />
          )}
        </div>
      )}

      {selecting && (
        <ProgressionButton
          direction="left"
          label="Back"
          animateEntrance={selectEnter}
          onClick={() => router.push("/introduction")}
        />
      )}

      {camera && !ready && (
        <ProgressionButton
          direction="left"
          label="Back"
          hideLabel
          onClick={resetToSelect}
          className={`${styles.backLight} ${previewReady ? styles.backLightVisible : ""}`}
        />
      )}

      {camera && ready && (
        <>
          <ProgressionButton
            direction="left"
            label="Back"
            onClick={resetToSelect}
            className={`${styles.backLight} ${previewReady ? styles.backLightVisible : ""}`}
          />
          <ProgressionButton
            direction="right"
            label="Proceed"
            onClick={handleProceed}
            className={`${styles.backLight} ${previewReady ? styles.backLightVisible : ""}`}
          />
        </>
      )}

      {preparing && (
        <div className={styles.preparing} role="status" aria-live="polite">
          <div
            className={styles.preparingCenter}
            style={{ "--prepare-diamond-size": `${PREPARE_DIAMOND_SIZE}px` } as any}
          >
            <DiamondField squareSize={PREPARE_DIAMOND_SIZE} inline />
            <p className={styles.preparingText}>Preparing Your Analysis ...</p>
          </div>
        </div>
      )}
    </main>
  );
};

export default Upload;
