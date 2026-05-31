import { z } from 'zod';

// === Auth Validators ===

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'El email es requerido')
    .email('Ingrese un email válido'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida'),
});

export const registerSchema = z
  .object({
    email: z
      .string()
      .min(1, 'El email es requerido')
      .email('Ingrese un email válido'),
    password: z
      .string()
      .min(8, 'La contraseña debe tener al menos 8 caracteres'),
    confirmPassword: z
      .string()
      .min(1, 'Debe confirmar la contraseña'),
    first_name: z
      .string()
      .min(1, 'El nombre es requerido'),
    last_name: z
      .string()
      .min(1, 'El apellido es requerido'),
    document_type: z.enum(['CC', 'CE', 'PASSPORT', 'NIT'], {
      required_error: 'Seleccione un tipo de documento',
    }),
    document_number: z
      .string()
      .min(1, 'El número de documento es requerido'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

export const profileSchema = z
  .object({
    first_name: z.string().min(1, 'El nombre es requerido'),
    last_name: z.string().min(1, 'El apellido es requerido'),
    current_password: z.string().optional(),
    new_password: z
      .string()
      .min(8, 'La contraseña debe tener al menos 8 caracteres')
      .optional()
      .or(z.literal('')),
    confirm_password: z.string().optional(),
  })
  .refine(
    (data) => {
      // If new_password is provided, current_password must be too
      if (data.new_password && data.new_password.length >= 8 && !data.current_password) {
        return false;
      }
      return true;
    },
    {
      message: 'Debe ingresar la contraseña actual',
      path: ['current_password'],
    }
  )
  .refine(
    (data) => {
      if (data.new_password && data.new_password.length >= 8) {
        return data.new_password === data.confirm_password;
      }
      return true;
    },
    {
      message: 'Las contraseñas no coinciden',
      path: ['confirm_password'],
    }
  );

// === Business Utilities ===

/**
 * Determines if an event has already passed based on its date.
 */
export function isEventPast(eventDate: string): boolean {
  return new Date(eventDate) < new Date();
}

/**
 * Determines if a location is available (has stock).
 */
export function isLocationAvailable(stock: number): boolean {
  return stock > 0;
}

/**
 * Determines if a user can purchase tickets for an event.
 */
export function canPurchaseEvent(
  eventDate: string,
  status: string,
  locations: Array<{ stock: number }>
): boolean {
  return (
    !isEventPast(eventDate) &&
    status === 'PUBLISHED' &&
    locations.some((loc) => loc.stock > 0)
  );
}

// === Types for form values ===

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;
