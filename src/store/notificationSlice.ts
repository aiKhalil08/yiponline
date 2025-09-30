import { StateCreator } from "zustand";

export type NotificationSlice = {
    notification: {
        status: "show" | "hide" | "close";
        pulse: boolean;
        message: string;
    };
    showNotification: (notification: string, pulse?: boolean) => void;
    hideNotification: () => void;
    closeNotification: () => void;
}

export const createNotificationSlice: StateCreator<NotificationSlice, [], [], NotificationSlice> = (set) => ({
    notification: {
        status: "close",
        pulse: false,
        message: "",
    },
    showNotification: (notification, pulse = false) => set((state) => ({
        notification: {
            status: "show",
            pulse: pulse,
            message: notification,
        }
    })),
    hideNotification: () => set((state) => ({
        notification: {
            ...state.notification,
            status: "hide",
        }
    })),
    closeNotification: () => set((state) => ({
        notification: {
            status: "close",
            pulse: false,
            message: "",
        }
    }))
})