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
