type TourGalleryProps = {
  images?: any[];
};

function getImage(item: any, index: number): string {
  const fallback = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=1600&auto=format&fit=crop",
  ];

  return (
    item?.url ||
    item?.data?.attributes?.url ||
    item?.data?.url ||
    item?.formats?.large?.url ||
    item?.formats?.medium?.url ||
    fallback[index % fallback.length]
  );
}

export default function TourGallery({ images = [] }: TourGalleryProps) {
  const items = images.length > 0 ? images.slice(0, 5) : new Array(5).fill(null);

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="section-heading">
          <div className="kicker">Gallery</div>
          <h2 className="section-title">Visual highlights</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div
            className="premium-card min-h-[480px] rounded-[28px] bg-cover bg-center"
            style={{ backgroundImage: `url(${getImage(items[0], 0)})` }}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {items.slice(1, 5).map((item, index) => (
              <div
                key={index}
                className="premium-card min-h-[228px] rounded-[24px] bg-cover bg-center"
                style={{ backgroundImage: `url(${getImage(item, index + 1)})` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}