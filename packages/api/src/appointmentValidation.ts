export type AppointmentField = "date" | "time" | "location" | "videoCallLink" | "duration";
export type AppointmentFieldErrors = Partial<Record<AppointmentField, string>>;

/** Field errors (causa + cómo arreglarlo, formularios.md §6) and the one-line summary for the banner. */
export function validateAppointmentFields(f: {
  date: string; time: string; modality: string; location: string; videoCallLink: string; duration: string;
}): { errors: AppointmentFieldErrors; message: string | null } {
  const errors: AppointmentFieldErrors = {};
  if (!f.date) errors.date = "Elige la fecha de la cita.";
  if (!f.time) errors.time = "Elige la hora de la cita.";
  if (f.modality === "PRESENCIAL" && !f.location.trim()) errors.location = "Escribe el lugar de la cita.";
  if (f.modality === "VIRTUAL" && !f.videoCallLink.trim()) errors.videoCallLink = "Escribe el enlace de la videollamada.";
  const minutes = Number(f.duration.trim());
  if (f.duration.trim() && !(Number.isInteger(minutes) && minutes >= 1)) {
    errors.duration = "La duración debe ser de al menos 1 minuto.";
  }
  const message =
    errors.date || errors.time
      ? "Fecha y hora son obligatorios."
      : errors.location
        ? "El lugar es obligatorio para citas presenciales."
        : errors.videoCallLink
          ? "El link de videollamada es obligatorio para citas virtuales."
          : errors.duration ?? null;
  return { errors, message };
}
