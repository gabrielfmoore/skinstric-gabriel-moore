"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PhaseOptionPanel } from "@/components/PhaseOptionPanel";
import { ProgressionButton } from "@/components/ProgressionButton";
import { CameraPermissionDialog } from "@/components/CameraPermissionDialog";
import { CameraTips } from "@/components/CameraTips";
import { TakePictureButton } from "@/components/TakePictureButton";
import { TIMINGS, checkReducedMotion } from "@/lib/animations";
import styles from "./page.module.css";

type Stage = "select" | "loading" | "camera";
type Source = "camera" | "gallery";

const Upload = () => {
  const router = useRouter();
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
    if (stage === "select") {
      delete document.body.dataset.upload;
    } else {
      document.body.dataset.upload = stage;
    }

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

    // Next frame so fade-in CSS sees opacity 0 → 1.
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
    // Preview only for now — gallery expand/transition comes with the next page.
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

    // Mirror to match selfie preview.
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0);

    setCaptured(canvas.toDataURL("image/jpeg"));
  };

  const selecting = stage === "select";
  const loading = stage === "loading";
  const camera = stage === "camera";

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

      {(loading || camera) && (
        <div
          className={`${styles.tipsSlot} ${camera ? styles.tipsSlotCamera : styles.tipsSlotLoading}`}
        >
          <CameraTips variant={camera ? "light" : "dark"} visible={loadingTextVisible || camera} />
        </div>
      )}

      {camera && (
        <div className={styles.preview}>
          {captured ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={captured} alt="Selected preview" className={styles.previewImage} />
          ) : source === "camera" ? (
            <video ref={videoRef} className={styles.previewVideo} autoPlay playsInline muted />
          ) : null}

          {source === "camera" && (
            <TakePictureButton visible={previewReady} onClick={handleTakePicture} />
          )}
        </div>
      )}

      {selecting && (
        <ProgressionButton direction="left" label="Back" onClick={() => router.push("/introduction")} />
      )}

      {camera && (
        <ProgressionButton
          direction="left"
          label="Back"
          hideLabel
          onClick={resetToSelect}
          className={`${styles.backLight} ${previewReady ? styles.backLightVisible : ""}`}
        />
      )}
    </main>
  );
};

export default Upload;
