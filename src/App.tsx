import { useEffect, useMemo, useRef, useState } from "react";
import { PetalCanvas } from "./components/PetalCanvas";
import {
  filmRows,
  photoFilters,
  photos,
  profile,
  type Photo,
} from "./data/portfolio";

type LightboxTone = "rose" | "golden" | "crimson";

const LIGHTBOX_TONES: { id: LightboxTone; label: string }[] = [
  { id: "rose", label: "Hồng Phim" },
  { id: "golden", label: "Vàng Nắng" },
  { id: "crimson", label: "Ánh Đỏ" },
];

function ArrowMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 16.5 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function FilmStrip({
  row,
  rowIndex,
  direction,
}: {
  row: number[];
  rowIndex: number;
  direction: "left" | "right";
}) {
  const sequence = [...row, ...row];

  return (
    <div
      className={`film-lane film-lane--${direction}`}
      aria-label={`Dải ảnh dọc ${rowIndex + 1}, chuyển động sang ${direction === "left" ? "trái" : "phải"}`}
    >
      <div className="film-track">
        {sequence.map((photoId, sequenceIndex) => {
          const photo = photos.find((item) => item.id === photoId);
          const isDuplicate = sequenceIndex >= row.length;

          if (!photo) return null;

          return (
            <div
              aria-hidden={isDuplicate || undefined}
              className="film-frame"
              key={`${rowIndex}-${sequenceIndex}-${photo.id}`}
            >
              <img
                alt={isDuplicate ? "" : photo.alt}
                loading={rowIndex === 0 && sequenceIndex < 4 ? "eager" : "lazy"}
                src={photo.src}
                style={{ objectPosition: photo.position }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GalleryItem({
  photo,
  index,
  onOpen,
}: {
  photo: Photo;
  index: number;
  onOpen: (photo: Photo) => void;
}) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  const updateSpot = (clientX: number, clientY: number) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x.toFixed(1)}%`);
    el.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <article className={`gallery-item gallery-item--${photo.layout} reveal`}>
      <button
        ref={btnRef}
        aria-label={`Xem ảnh ${photo.title}`}
        className={`gallery-image-button${isPressed ? " is-pressed" : ""}`}
        onClick={() => onOpen(photo)}
        onPointerEnter={(e) => updateSpot(e.clientX, e.clientY)}
        onPointerMove={(e) => updateSpot(e.clientX, e.clientY)}
        onPointerDown={(e) => {
          updateSpot(e.clientX, e.clientY);
          setIsPressed(true);
        }}
        onPointerUp={() => setIsPressed(false)}
        onPointerLeave={() => setIsPressed(false)}
        onPointerCancel={() => setIsPressed(false)}
        type="button"
      >
        {/* Base muted film layer */}
        <img
          alt={photo.alt}
          className="gallery-img-base"
          loading="lazy"
          src={photo.src}
          style={{ objectPosition: photo.position }}
        />
        {/* Interactive color-shifted layer inside spotlight / press zone */}
        <img
          alt=""
          aria-hidden="true"
          className="gallery-img-color"
          loading="lazy"
          src={photo.src}
          style={{ objectPosition: photo.position }}
        />
        <span aria-hidden="true" className="gallery-color-aura" />
        <span aria-hidden="true" className="gallery-image-action">
          Chạm để chuyển sắc &amp; xem kỹ <ArrowMark />
        </span>
      </button>
      <div className="gallery-caption">
        <span className="gallery-caption__number">{String(index + 1).padStart(2, "0")}</span>
        <div className="gallery-caption__text">
          <h3>{photo.title}</h3>
          <p>{photo.note}</p>
        </div>
        <span className="gallery-caption__category">{photo.category}</span>
      </div>
    </article>
  );
}

function ImageViewer({
  photo,
  onClose,
  onChange,
}: {
  photo: Photo;
  onClose: () => void;
  onChange: (photo: Photo) => void;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tone, setTone] = useState<LightboxTone>("rose");
  const [isInspecting, setIsInspecting] = useState(false);

  const photoIndex = photos.findIndex((item) => item.id === photo.id);
  const go = (direction: -1 | 1) => {
    const nextIndex = (photoIndex + direction + photos.length) % photos.length;
    onChange(photos[nextIndex]);
  };

  const updateLens = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--lx", `${x.toFixed(1)}%`);
    el.style.setProperty("--ly", `${y.toFixed(1)}%`);
  };

  return (
    <div
      aria-label={`Ảnh phóng to: ${photo.title}`}
      aria-modal="true"
      className="lightbox"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      tabIndex={-1}
    >
      <div className="lightbox-bar">
        <span className="lightbox-brand">{profile.name}</span>
        <button aria-label="Đóng ảnh" className="lightbox-close" onClick={onClose} type="button">
          <span>Đóng</span>
          <span aria-hidden="true" className="lightbox-close__x">×</span>
        </button>
      </div>
      <button
        aria-label="Ảnh trước"
        className="lightbox-arrow lightbox-arrow--previous"
        onClick={() => go(-1)}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="m15 4-8 8 8 8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div className="lightbox-layout">
        <div
          ref={stageRef}
          className={`lightbox-image lightbox-image--${tone}${isInspecting ? " is-inspecting" : ""}`}
          onPointerEnter={(e) => {
            updateLens(e.clientX, e.clientY);
            setIsInspecting(true);
          }}
          onPointerMove={(e) => updateLens(e.clientX, e.clientY)}
          onPointerDown={(e) => {
            updateLens(e.clientX, e.clientY);
            setIsInspecting(true);
          }}
          onPointerLeave={() => setIsInspecting(false)}
        >
          <img
            alt={photo.alt}
            className="lightbox-img-base"
            src={photo.src}
            style={{ objectPosition: photo.position }}
          />
          <img
            alt=""
            aria-hidden="true"
            className="lightbox-img-color"
            src={photo.src}
            style={{ objectPosition: photo.position }}
          />
          <span aria-hidden="true" className="lightbox-lens-ring" />
        </div>
        <aside className="lightbox-copy">
          <p className="lightbox-copy__eyebrow">
            KHUNG HÌNH {String(photoIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
          </p>
          <h2>{photo.title}</h2>
          <p className="lightbox-copy__note">{photo.note}</p>
          <span className="lightbox-copy__category">{photo.category}</span>

          <div className="lightbox-tones">
            <span className="lightbox-tones__label">Sắc độ vùng tương tác</span>
            <div className="lightbox-tones__pills" role="group" aria-label="Chọn sắc độ màu">
              {LIGHTBOX_TONES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={tone === item.id}
                  className={`lightbox-tone-btn${tone === item.id ? " is-active" : ""}`}
                  onClick={() => setTone(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="lightbox-tones__hint">Di chuyển hoặc chạm vào ảnh để chuyển màu trong vùng xem kỹ.</p>
          </div>
        </aside>
      </div>
      <button
        aria-label="Ảnh tiếp theo"
        className="lightbox-arrow lightbox-arrow--next"
        onClick={() => go(1)}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="m9 4 8 8-8 8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
    </div>
  );
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<(typeof photoFilters)[number]>("Tất cả");
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  const visiblePhotos = useMemo(
    () =>
      activeFilter === "Tất cả"
        ? photos
        : photos.filter((photo) => photo.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    document.documentElement.classList.add("has-motion");
    const targets = document.querySelectorAll<HTMLElement>(".reveal");

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return () => document.documentElement.classList.remove("has-motion");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-motion");
    };
  }, [activeFilter]);

  useEffect(() => {
    if (!activePhoto) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
      if (event.key === "ArrowRight") {
        setActivePhoto((current) => {
          if (!current) return current;
          const index = photos.findIndex((item) => item.id === current.id);
          return photos[(index + 1) % photos.length];
        });
      }
      if (event.key === "ArrowLeft") {
        setActivePhoto((current) => {
          if (!current) return current;
          const index = photos.findIndex((item) => item.id === current.id);
          return photos[(index - 1 + photos.length) % photos.length];
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto]);

  return (
    <main>
      <PetalCanvas />

      <section aria-label="Ba dải ảnh dọc chuyển động xen kẽ" className="hero" id="home">
        <div className="film-stack">
          {filmRows.map((row, rowIndex) => (
            <FilmStrip
              direction={rowIndex === 1 ? "left" : "right"}
              key={rowIndex}
              row={row}
              rowIndex={rowIndex}
            />
          ))}
        </div>
        <div aria-hidden="true" className="hero-vignette" />
        <header className="hero-header">
          <a aria-label="Nguyễn Thùy Châm, về đầu trang" className="hero-brand" href="#home">
            <span className="hero-brand__mark">c.</span>
            <span className="hero-brand__text">
              <strong>Nguyễn Thùy Châm</strong>
              <small>Personal cinema archive</small>
            </span>
          </a>
          <nav aria-label="Điều hướng chính" className="hero-nav">
            <a href="#archive">Bộ ảnh <span>01</span></a>
            <a href="#about">Về tôi <span>02</span></a>
            <a href="#contact">Liên hệ <span>03</span></a>
          </nav>
        </header>
        <div className="hero-title-wrap">
          <a className="hero-pill" href="#archive">
            <span aria-hidden="true" className="hero-pill__dot" />
            <span>35MM PORTRAIT REEL</span>
          </a>
          <h1>{profile.name}</h1>
          <p>{profile.descriptor}</p>
        </div>
        <a aria-label="Cuộn xuống bộ ảnh" className="hero-scroll-hint" href="#archive">
          <span>Cuộn xuống để chạm cánh hoa</span>
          <span aria-hidden="true" className="hero-scroll-line" />
        </a>
      </section>

      <section aria-labelledby="archive-title" className="archive-section" id="archive">
        <div className="archive-heading">
          <div className="archive-heading__main reveal">
            <p className="eyebrow"><span>01</span> / BỘ SƯU TẬP RIÊNG</p>
            <h2 id="archive-title">{profile.archiveTitle}</h2>
          </div>
          <div className="archive-heading__side reveal">
            <p className="archive-heading__description">{profile.archiveDescription}</p>
            <div className="petal-hint-badge">
              <span aria-hidden="true" className="petal-hint-badge__dot" />
              <span>Vuốt nhẹ màn hình để lay động cánh hoa &amp; chạm vào ảnh để chuyển sắc</span>
            </div>
          </div>
        </div>

        <div className="archive-controls">
          <span className="archive-count">{String(visiblePhotos.length).padStart(2, "0")} KHUNG HÌNH</span>
          <div aria-label="Lọc ảnh theo chủ đề" className="filter-list" role="group">
            {photoFilters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter}
                className={`filter-button${activeFilter === filter ? " is-active" : ""}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="gallery-grid">
          {visiblePhotos.map((photo, index) => (
            <GalleryItem index={index} key={photo.id} onOpen={setActivePhoto} photo={photo} />
          ))}
        </div>
        <p className="archive-footnote">
          Ảnh hiện tại là ảnh tham chiếu để xem bố cục. Thay bằng ảnh của bạn trong tệp nội dung.
        </p>
      </section>

      <section aria-labelledby="about-title" className="about-section" id="about">
        <div className="about-image-column reveal">
          <div className="about-image-frame">
            <img
              alt={photos[0].alt}
              loading="lazy"
              src={photos[0].src}
              style={{ objectPosition: photos[0].position }}
            />
            <span className="about-image-index">01 / MỘT KHUNG HÌNH MẪU</span>
          </div>
          <span className="about-image-caption">GÓC NHÌN RIÊNG CỦA CHÂM</span>
        </div>
        <div className="about-copy reveal">
          <p className="eyebrow"><span>02</span> / BÊN TRONG KHUNG HÌNH</p>
          <h2 id="about-title">{profile.aboutTitle}</h2>
          {profile.aboutParagraphs.map((paragraph) => (
            <p className="about-paragraph" key={paragraph}>{paragraph}</p>
          ))}
          <a className="text-link" href="#archive">
            Trở lại bộ ảnh <ArrowMark />
          </a>
          <span aria-hidden="true" className="about-signature">châm.</span>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="contact-section" id="contact">
        <div className="contact-heading">
          <div>
            <p className="eyebrow"><span>03</span> / KẾT NỐI</p>
            <h2 id="contact-title">Mọi câu chuyện<br />bắt đầu từ một lời chào.</h2>
          </div>
          <div className="contact-side">
            <p>Một góc nhỏ còn để ngỏ cho những điều bạn muốn thêm vào sau này.</p>
            <div className="contact-links">
              {profile.email && <a href={`mailto:${profile.email}`}>Gửi email <ArrowMark /></a>}
              {profile.instagramUrl && (
                <a href={profile.instagramUrl} rel="noreferrer" target="_blank">
                  Instagram <ArrowMark />
                </a>
              )}
              {!profile.email && !profile.instagramUrl && (
                <span className="contact-placeholder">Thông tin liên hệ đang để ngỏ</span>
              )}
            </div>
          </div>
        </div>
        <footer className="site-footer">
          <a className="footer-name" href="#home">nguyễn thùy châm<span>© {new Date().getFullYear()}</span></a>
          <span className="footer-credit">MỘT NHẬT KÝ BẰNG HÌNH ẢNH</span>
          <a className="back-to-top" href="#home">Về đầu phim <span aria-hidden="true">↑</span></a>
        </footer>
      </section>

      {activePhoto && (
        <ImageViewer
          onChange={setActivePhoto}
          onClose={() => setActivePhoto(null)}
          photo={activePhoto}
        />
      )}
    </main>
  );
}
