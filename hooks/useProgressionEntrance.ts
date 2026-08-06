"use client";

import { useState } from "react";
import { takeProgressionEntrance } from "@/lib/progressionEntrance";

export const useProgressionEntrance = () => useState(takeProgressionEntrance)[0];
