import { useId, useMemo } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";

type Region = { id: number; name: string };
type Province = Region;
type Regency = Region & { province_id: number };
type District = Region & { regency_id: number };

type RegionData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

function useRegionFilter(data: RegionData) {
  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get("province");
  const regencyId = searchParams.get("regency");
  const districtId = searchParams.get("district");

  const isResetDisabled = !provinceId && !regencyId && !districtId;

  const availableRegencies = useMemo(
    () => data.regencies.filter((r) => r.province_id.toString() === provinceId),
    [data.regencies, provinceId],
  );

  const availableDistricts = useMemo(
    () => data.districts.filter((d) => d.regency_id.toString() === regencyId),
    [data.districts, regencyId],
  );

  const selectedProvince = data.provinces.find(
    (p) => p.id.toString() === provinceId,
  );
  const selectedRegency = availableRegencies.find(
    (r) => r.id.toString() === regencyId,
  );
  const selectedDistrict = availableDistricts.find(
    (d) => d.id.toString() === districtId,
  );

  const handleFilterChange = (
    level: "province" | "regency" | "district",
    value: string,
  ) => {
    const newParams = new URLSearchParams(searchParams);

    if (value) {
      newParams.set(level, value);
    } else {
      newParams.delete(level);
    }

    if (level === "province") {
      newParams.delete("regency");
      newParams.delete("district");
    } else if (level === "regency") {
      newParams.delete("district");
    }

    setSearchParams(newParams);
  };

  const handleReset = () => setSearchParams({});

  return {
    ids: { provinceId, regencyId, districtId },
    selected: { selectedProvince, selectedRegency, selectedDistrict },
    lists: { availableRegencies, availableDistricts },
    isResetDisabled,
    handleFilterChange,
    handleReset,
  };
}

interface IconProps {
  className?: string;
}
const LogoIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
  </svg>
);

const ProvinceIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
    />
  </svg>
);

const RegencyIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
    />
  </svg>
);

const DistrictIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const ResetIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
    />
  </svg>
);

const ArrowDownIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M19 14l-7 7m0 0l-7-7m7 7V3"
    />
  </svg>
);

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Region[];
  icon: React.ReactNode;
}
const SelectField: React.FC<SelectFieldProps> = ({
  label,
  options,
  icon,
  id,
  ...props
}) => {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div>
      <label
        htmlFor={selectId}
        className="block text-xs font-bold text-slate-500 mb-2 uppercase cursor-pointer"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl appearance-none bg-white text-sm disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors cursor-pointer"
          {...props}
        >
          <option value="" disabled>
            Pilih {label}
          </option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.name}
            </option>
          ))}
        </select>
        <div className="absolute left-3 top-3 text-slate-400 pointer-events-none">
          {icon}
        </div>
      </div>
    </div>
  );
};

const RegionDisplay: React.FC<{ label: string; name: string }> = ({
  label,
  name,
}) => (
  <div className="flex flex-col items-center animate-fadeIn">
    <span className="text-xs font-bold tracking-widest text-blue-400 mb-2 uppercase">
      {label}
    </span>
    <h2 className="text-6xl font-extrabold text-slate-800 tracking-tight text-center">
      {name}
    </h2>
  </div>
);

const ArrowSeparator = () => (
  <div className="text-slate-300 animate-fadeIn">
    <ArrowDownIcon />
  </div>
);

interface BreadcrumbProps {
  selectedProvince: Province | undefined;
  selectedRegency: Regency | undefined;
  selectedDistrict: District | undefined;
  onFilterChange: (
    level: "province" | "regency" | "district",
    value: string,
  ) => void;
  onReset: () => void;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  selectedProvince,
  selectedRegency,
  selectedDistrict,
  onFilterChange,
  onReset,
}) => {
  const isIndonesiaLast = !selectedProvince;
  const isProvinceLast = selectedProvince && !selectedRegency;
  const isRegencyLast = selectedRegency && !selectedDistrict;
  const isDistrictLast = !!selectedDistrict;

  return (
    <div className="breadcrumb border-b border-slate-200 px-8 py-6 flex items-center gap-2 text-sm font-semibold">
      <button
        onClick={onReset}
        className={`focus:outline-none transition-colors ${
          isIndonesiaLast
            ? "text-blue-600 cursor-default"
            : "text-slate-400 hover:text-slate-600 hover:underline cursor-pointer"
        }`}
        disabled={isIndonesiaLast}
      >
        Indonesia
      </button>

      {selectedProvince && (
        <>
          <span className="text-slate-300">{">"}</span>
          <button
            onClick={() =>
              onFilterChange("province", selectedProvince.id.toString())
            }
            className={`focus:outline-none transition-colors ${
              isProvinceLast
                ? "text-blue-600 cursor-default"
                : "text-slate-400 hover:text-slate-600 hover:underline cursor-pointer"
            }`}
            disabled={isProvinceLast}
          >
            {selectedProvince.name}
          </button>
        </>
      )}

      {selectedRegency && (
        <>
          <span className="text-slate-300">{">"}</span>
          <button
            onClick={() =>
              onFilterChange("regency", selectedRegency.id.toString())
            }
            className={`focus:outline-none transition-colors ${
              isRegencyLast
                ? "text-blue-600 cursor-default"
                : "text-slate-400 hover:text-slate-600 hover:underline cursor-pointer"
            }`}
            disabled={isRegencyLast}
          >
            {selectedRegency.name}
          </button>
        </>
      )}

      {selectedDistrict && (
        <>
          <span className="text-slate-300">{">"}</span>
          <span
            className={`focus:outline-none transition-colors ${
              isDistrictLast
                ? "text-blue-600 cursor-default"
                : "text-slate-400 hover:text-slate-600 hover:underline cursor-pointer"
            }`}
          >
            {selectedDistrict.name}
          </span>
        </>
      )}
    </div>
  );
};

interface SidebarProps {
  provinces: Province[];
  availableRegencies: Regency[];
  availableDistricts: District[];
  ids: {
    provinceId: string | null;
    regencyId: string | null;
    districtId: string | null;
  };
  isResetDisabled: boolean;
  onFilterChange: (
    level: "province" | "regency" | "district",
    value: string,
  ) => void;
  onReset: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  provinces,
  availableRegencies,
  availableDistricts,
  ids,
  isResetDisabled,
  onFilterChange,
  onReset,
}) => (
  <aside className="w-80 border-r border-slate-200 bg-slate-50 flex flex-col">
    <div className="p-6 border-b border-slate-200 flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
        <LogoIcon />
      </div>
      <h1 className="font-bold text-lg">Frontend Assessment</h1>
    </div>

    <div className="p-6 flex flex-col flex-1">
      <h2 className="text-xs font-bold text-slate-400 tracking-wider mb-6">
        FILTER WILAYAH
      </h2>

      <div className="flex flex-col gap-6">
        <SelectField
          label="Provinsi"
          name="province"
          value={ids.provinceId || ""}
          onChange={(e) => onFilterChange("province", e.target.value)}
          options={provinces}
          icon={<ProvinceIcon />}
        />

        <SelectField
          label="Kota/Kabupaten"
          name="regency"
          value={ids.regencyId || ""}
          onChange={(e) => onFilterChange("regency", e.target.value)}
          options={availableRegencies}
          disabled={!ids.provinceId}
          icon={<RegencyIcon />}
        />

        <SelectField
          label="Kecamatan"
          name="district"
          value={ids.districtId || ""}
          onChange={(e) => onFilterChange("district", e.target.value)}
          options={availableDistricts}
          disabled={!ids.regencyId}
          icon={<DistrictIcon />}
        />
      </div>

      <div className="mt-auto">
        <button
          onClick={onReset}
          disabled={isResetDisabled}
          className={`w-full text-sm py-3 border-2 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors ${
            isResetDisabled
              ? "border-slate-200 text-slate-300 bg-slate-100 cursor-not-allowed"
              : "border-blue-600 text-slate-500 hover:bg-blue-50 cursor-pointer"
          }`}
        >
          <ResetIcon />
          RESET
        </button>
      </div>
    </div>
  </aside>
);

export default function FilterPage() {
  const data = useLoaderData() as RegionData;
  const {
    ids,
    selected,
    lists,
    isResetDisabled,
    handleFilterChange,
    handleReset,
  } = useRegionFilter(data);

  return (
    <div className="flex h-screen w-full bg-white font-sans text-slate-800">
      <Sidebar
        provinces={data.provinces}
        availableRegencies={lists.availableRegencies}
        availableDistricts={lists.availableDistricts}
        ids={ids}
        isResetDisabled={isResetDisabled}
        onFilterChange={handleFilterChange}
        onReset={handleReset}
      />

      <div className="flex-1 flex flex-col bg-white">
        <Breadcrumb
          selectedProvince={selected.selectedProvince}
          selectedRegency={selected.selectedRegency}
          selectedDistrict={selected.selectedDistrict}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        <main className="flex-1 flex flex-col items-center justify-center p-10 overflow-y-auto gap-8">
          {!selected.selectedProvince ? (
            <div className="text-slate-400 text-lg">
              Silakan pilih provinsi terlebih dahulu dari filter di sebelah
              kiri.
            </div>
          ) : (
            <>
              <RegionDisplay
                label="Provinsi"
                name={selected.selectedProvince.name}
              />

              {selected.selectedRegency && (
                <>
                  <ArrowSeparator />
                  <RegionDisplay
                    label="Kota / Kabupaten"
                    name={selected.selectedRegency.name}
                  />
                </>
              )}

              {selected.selectedDistrict && (
                <>
                  <ArrowSeparator />
                  <RegionDisplay
                    label="Kecamatan"
                    name={selected.selectedDistrict.name}
                  />
                </>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
