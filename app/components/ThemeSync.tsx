"use client";

import { useLayoutEffect } from "react";
import { applyTheme, getStoredTheme } from "../lib/theme";

/**
 * Re-applies the theme when the document shell is mounted again, which happens
 * on client navigation between two locales and drops the class on `<html>`.
 */
export default function ThemeSync() {
  useLayoutEffect(() => applyTheme(getStoredTheme()), []);
  return null;
}
