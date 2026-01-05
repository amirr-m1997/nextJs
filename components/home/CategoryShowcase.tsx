type Cat = {
    id: string;
    title: string;
    subtitle: string;
    image: string;
  };
  
  const cats: Cat[] = [
    {
      id: "1",
      title: "کت و شلوار",
      subtitle: "استایل رسمی و شیک",
      image:
        "https://images.unsplash.com/photo-1520975682031-a2d96d2d7a28?fm=jpg&q=80&w=1400",
    },
    {
      id: "2",
      title: "پیراهن",
      subtitle: "کلاسیک تا روزمره",
      image:
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?fm=jpg&q=80&w=1400",
    },
    {
      id: "3",
      title: "هودی و دورس",
      subtitle: "گرم و راحت",
      image:
        "https://images.unsplash.com/photo-1520975958225-9bcd2c1e03a7?fm=jpg&q=80&w=1400",
    },
    {
      id: "4",
      title: "کفش و کتونی",
      subtitle: "برای هر موقعیت",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?fm=jpg&q=80&w=1400",
    },
  ];
  
  export default function CategoryShowcase() {
    return (
      <section style={{ padding: "0 16px", marginTop: 26 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 12,
            }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 900, margin: 0 }}>
              بهترین دسته‌بندی‌ها
            </h2>
            <button
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "rgb(var(--muted))",
                fontFamily: "var(--font-vazir)",
              }}
            >
              مشاهده همه
            </button>
          </div>
  
          {/* Grid */}
          <div
            style={{
              display: "grid",
              gap: 12,
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            }}
          >
            {cats.map((c) => (
              <a
                key={c.id}
                href="#"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  borderRadius: 18,
                  overflow: "hidden",
                  border: "1px solid rgb(var(--border))",
                  background: "rgb(var(--card))",
                  position: "relative",
                  height: 170,
                }}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
  
                {/* Overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.05))",
                  }}
                />
  
                <div style={{ position: "absolute", right: 12, bottom: 12 }}>
                  <div
                    style={{
                      color: "white",
                      fontWeight: 900,
                      fontSize: 16,
                      lineHeight: 1.4,
                    }}
                  >
                    {c.title}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 12 }}>
                    {c.subtitle}
                  </div>
                </div>
              </a>
            ))}
          </div>
  
          {/* توضیح کوچک برای موبایل */}
          <div style={{ marginTop: 10, color: "rgb(var(--muted))", fontSize: 12 }}>
            (در مرحله بعد، این‌ها به صفحات دسته‌بندی واقعی وصل می‌شن)
          </div>
        </div>
      </section>
    );
  }
  