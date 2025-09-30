import { create } from "zustand";
import { createProductSlice, ProductSlice } from "./productSlice";
import { createNotificationSlice, NotificationSlice } from "./notificationSlice";

const useAppStore = create<ProductSlice & NotificationSlice>()(
    (...a) => ({
        ...createProductSlice(...a),
        ...createNotificationSlice(...a),
    })
);

export default useAppStore;