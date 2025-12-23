interface SchoolCardProps {
  title: String;
  subtitle: String;
  size?: "small" | "large";
}

const CardStatus: React.FC<SchoolCardProps> = ({
  title,
  subtitle,
  size = "small",
}) => {
  const isLarge = size === "large";
  return (
    <div
      className={`${
        isLarge
          ? "w-full lg:w-[48%] h-[300px] pt-20"
          : "w-full lg:w-[30%] h-[100px]"
      } bg-white p-3 rounded-2xl shadow-2xl shadow-[0_0_20px_rgba(0,0,0,0.12)] flex flex-col justify-between`}
    >
      <h4
        className={`font-bold text-center text-gray-800 ${
          isLarge ? "text-3xl" : "text-lg"
        }`}
      >
        {title}
      </h4>

      <div
        className={`${
          isLarge
            ? "flex justify-center items-center h-full pb-25"
            : "flex justify-center items-center h-full pb-0"
        }`}
      >
        <p
          className={`${
            isLarge ? "text-4xl" : "text-2xl"
          } font-extrabold text-green-600`}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default CardStatus;
