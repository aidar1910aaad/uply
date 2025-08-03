import { CheckCircle, XCircle, MinusCircle } from "lucide-react";

// Функция для рендера иконок
export const getIcon = (type: string) => {
  switch (type) {
    case "check":
      return <CheckCircle className="w-5 h-5 text-black group-hover:text-white" />;
    case "cross":
      return <XCircle className="w-5 h-5 text-black group-hover:text-white" />;
    case "minus":
      return <MinusCircle className="w-5 h-5 text-black group-hover:text-white" />;
    default:
      return null;
  }
};
