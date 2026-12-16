import api from "./axios";
import { CUSTOM_SERVICE } from "../../../shared/serviceCatalog";

export { CUSTOM_SERVICE };

/**
 * Submit a contact inquiry from either Home Page ("home_page") or Contact Page ("contact_page").
 */
export const submitContact = async ({
  source,
  name,
  email,
  phone,
  division,
  service,
  customService,
  message,
  website = "",
}) => {
  const isCustom = service === CUSTOM_SERVICE;

  const payload = {
    source,
    name: String(name || "").trim(),
    email: String(email || "").trim(),
    phone: String(phone || "").trim(),
    division: String(division || "").trim(),
    service: isCustom ? CUSTOM_SERVICE : String(service || "").trim(),
    custom_service_requirement: isCustom
      ? String(customService || "").trim()
      : "",
    message: String(message || "").trim(),
    website: website || "",
  };

  const { data } = await api.post("/contacts", payload);
  return data;
};
