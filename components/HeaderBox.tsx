import { cn } from "@/lib/utils"

const HeaderBox = ({
  type = "title",
  title,
  subtext,
  user,
  mode = "default",
}: HeaderBoxProps) => {
  return (
    <div className={cn("header-box", mode === "light" && "header-box--light")}>
      <h1 className="header-box-title">
        {title}
        {type === "greeting" && (
          <span
            className={cn(mode === "light" ? "text-white" : "text-bankGradient")}
          >
            &nbsp;{user}
          </span>
        )}
      </h1>
      <p className="header-box-subtext">{subtext}</p>
    </div>
  )
}

export default HeaderBox