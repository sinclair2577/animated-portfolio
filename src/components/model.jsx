import "@google/model-viewer";
import { useTranslations } from "next-intl";
import { assetPath } from "@/lib/paths";

const Model = () => {
  const t = useTranslations("Home");
  return (
    <model-viewer
      alt={t("modelAlt")}
      src={assetPath("/before_concert.glb")}
      ar
      shadow-intensity="1"
      camera-controls
      style={{ width: "100%", height: "100%" }}
    ></model-viewer>
  );
};

export default Model;
