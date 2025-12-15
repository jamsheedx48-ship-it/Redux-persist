import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeReducer";
import { persistStore,persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig={
    key: "root",
    storage
}

const persistedReducer= persistReducer(persistConfig,themeReducer)
export const store = configureStore({
   reducer:{
      theme: persistedReducer
   }
})

export const persistor=persistStore(store)