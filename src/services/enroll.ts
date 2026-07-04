import { api } from "../api/api";
import { Enroll } from "../types/enroll";

// LIST
export const getEnroll = async () => {
  const response = await api.get("/enroll");
  return response.data;
};

// DETAIL
export const getDetail = async (id: number) => {
  const response = await api.get(`/enroll?id=${id}`);
  return response.data.data;
};

// CREATE
export const createEnroll = async (data: Omit<Enroll, "id">) => {
  try {
    const response = await api.post("/enroll", {
      type: data.type,
      service: data.service,
      user: data.user,
    });

    return response.data;
  } catch (err: any) {
    console.log("CREATE STATUS:", err.response?.status);
    console.log("CREATE DATA:", err.response?.data);
    throw err;
  }
};

// UPDATE
export const updateEnroll = async (data: Enroll) => {
  try {
    const response = await api.post("/enroll", {
      id: data.id,
      type: data.type,
      service: data.service,
      user: data.user,
    });

    return response.data;
  } catch (err: any) {
    console.log("UPDATE STATUS:", err.response?.status);
    console.log("UPDATE DATA:", err.response?.data);
    throw err;
  }
};

// DELETE
export const deleteEnroll = async (id: number) => {
  const formData = new FormData();
  formData.append("id", String(id));

  console.log("========== DELETE REQUEST ==========");
  console.log("ID:", id);

  // React Native FormData tidak bisa langsung di-console,
  // gunakan _parts untuk debugging.
  // @ts-ignore
  console.log("FORM DATA:", formData._parts);

  try {
    const response = await api.post("/enroll", formData, {
      headers: {
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_TOKEN}`,
      },
    });

    console.log("DELETE RESPONSE:", response.data);

    return response.data;
  } catch (err: any) {
    console.log("DELETE STATUS:", err.response?.status);
    console.log("DELETE DATA:", err.response?.data);

    console.log("DELETE CONFIG:", {
      url: err.config?.url,
      method: err.config?.method,
      headers: err.config?.headers,
      data: err.config?.data,
    });

    throw err;
  }
};
