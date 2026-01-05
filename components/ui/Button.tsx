type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ style, ...props }: Props) {
  return (
    <button
      {...props}
      style={{
        padding: "10px 14px",
        borderRadius: 12,
        border: "1px solid rgba(0,0,0,0)",
        background: "rgb(var(--primary))",
        color: "white",
        cursor: "pointer",
        fontFamily: "var(--font-vazir)",
        ...style,
      }}
    />
  );
}
