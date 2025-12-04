import z from "zod";

export const LoginSchema = z.object({
    email: z.
        string()
        .min(10, "Email minimal terdiri dari 10 karakter")
        .max(15, "Email tidak boleh melebih 15 karakter")
        .email("Isikan email dengan benar"),

    password: z
        .string()
        .min(8, "Password harus terdiri dari 8 karakter")
        .regex(/[A-Z]/, "Password harus mengandung huruf besar")
        .regex(/[a-z]/, "Password harus mengandung huruf kecil")
        .regex(/[0-9]/, "Password harus mengandung karakter angka")
        .regex(
            /[^A-Za-z0-9]/,
            "Password harus mengandung simbol"
        ),
})

export type LoginFormValues = z.infer<typeof LoginSchema>;