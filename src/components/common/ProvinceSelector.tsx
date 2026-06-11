import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const PROVINCES = [
  { code: "all", name: "全国" },
  { code: "beijing", name: "北京市" },
  { code: "tianjin", name: "天津市" },
  { code: "hebei", name: "河北省" },
  { code: "shanxi", name: "山西省" },
  { code: "neimenggu", name: "内蒙古自治区" },
  { code: "liaoning", name: "辽宁省" },
  { code: "jilin", name: "吉林省" },
  { code: "heilongjiang", name: "黑龙江省" },
  { code: "shanghai", name: "上海市" },
  { code: "jiangsu", name: "江苏省" },
  { code: "zhejiang", name: "浙江省" },
  { code: "anhui", name: "安徽省" },
  { code: "fujian", name: "福建省" },
  { code: "jiangxi", name: "江西省" },
  { code: "shandong", name: "山东省" },
  { code: "henan", name: "河南省" },
  { code: "hubei", name: "湖北省" },
  { code: "hunan", name: "湖南省" },
  { code: "guangdong", name: "广东省" },
  { code: "guangxi", name: "广西壮族自治区" },
  { code: "hainan", name: "海南省" },
  { code: "chongqing", name: "重庆市" },
  { code: "sichuan", name: "四川省" },
  { code: "guizhou", name: "贵州省" },
  { code: "yunnan", name: "云南省" },
  { code: "xizang", name: "西藏自治区" },
  { code: "shaanxi", name: "陕西省" },
  { code: "gansu", name: "甘肃省" },
  { code: "qinghai", name: "青海省" },
  { code: "ningxia", name: "宁夏回族自治区" },
  { code: "xinjiang", name: "新疆维吾尔自治区" },
];

interface ProvinceSelectorProps {
  value?: string;
  onChange?: (code: string, name: string) => void;
  placeholder?: string;
  className?: string;
}

export default function ProvinceSelector({
  value = "all",
  onChange,
  placeholder = "选择省份",
  className,
}: ProvinceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedProvince = PROVINCES.find((p) => p.code === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: string, name: string) => {
    onChange?.(code, name);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex h-10 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 text-left text-sm transition-colors",
          "hover:border-teal-500 hover:shadow-sm",
          "focus:outline-none focus:ring-2 focus:ring-teal-500/20",
          isOpen && "border-teal-500 ring-2 ring-teal-500/20"
        )}
      >
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-slate-400" />
          <span className={cn(selectedProvince ? "text-slate-900" : "text-slate-500")}>
            {selectedProvince?.name || placeholder}
          </span>
        </div>
        <ChevronDown
          className={cn("h-4 w-4 text-slate-400 transition-transform", isOpen && "rotate-180")}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-64 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
          <div className="max-h-64 overflow-y-auto py-1">
            {PROVINCES.map((province) => (
              <button
                key={province.code}
                type="button"
                onClick={() => handleSelect(province.code, province.name)}
                className={cn(
                  "flex w-full items-center justify-between px-3 py-2 text-sm transition-colors",
                  province.code === value
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <span>{province.name}</span>
                {province.code === value && (
                  <Check className="h-4 w-4 text-teal-600" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
