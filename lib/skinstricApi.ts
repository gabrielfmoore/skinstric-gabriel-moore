const PHASE_ONE_URL =
  "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseOne";

interface PhaseOnePayload {
  name: string;
  location: string;
}

export interface PhaseOneResponse {
  success: boolean;
  message: string;
}

export const submitPhaseOne = async (
  payload: PhaseOnePayload,
): Promise<PhaseOneResponse> => {
  const response = await fetch(PHASE_ONE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: PhaseOneResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
};

const PHASE_TWO_URL =
  "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseTwo";

export type DemographicScores = Record<string, number>;

export type PhaseTwoData = {
  race: DemographicScores;
  age: DemographicScores;
  gender: DemographicScores;
};

export type PhaseTwoResponse = {
  message: string;
  data: PhaseTwoData;
};

export const submitPhaseTwo = async (image: string): Promise<PhaseTwoResponse> => {
  const base64 = image.includes(",") ? image.split(",")[1] : image;

  const response = await fetch(PHASE_TWO_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: base64 }),
  });

  const data: PhaseTwoResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
};