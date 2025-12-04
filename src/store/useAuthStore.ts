import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserProps {
    email: string;
    password: string;
}

