export default function Breadcrumbs({ categoryTitle }: { categoryTitle: string }) {
    return (
      <div style={{ color: "rgb(var(--muted))", fontSize: 13 }}>
        <span>خانه</span>
        <span style={{ margin: "0 6px" }}>›</span>
        <span>دسته‌بندی</span>
        <span style={{ margin: "0 6px" }}>›</span>
        <span style={{ color: "rgb(var(--text))", fontWeight: 800 }}>{categoryTitle}</span>
      </div>
    );
  }
  