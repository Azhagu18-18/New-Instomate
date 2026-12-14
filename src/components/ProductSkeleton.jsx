export default function ProductSkeleton({ count = 4 }) {
  return (
    <div className="row g-3 g-md-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="col-12 col-sm-6 col-md-4 col-xl-3">
          <div className="bg-white rounded-4 border p-3 h-100">
            <div className="skeleton-box mb-3" style={{ aspectRatio: '4 / 3' }} />
            <div className="skeleton-box mb-2" style={{ height: '16px', width: '40%' }} />
            <div className="skeleton-box mb-3" style={{ height: '22px', width: '90%' }} />
            <div className="d-flex gap-2 mb-3">
              <div className="skeleton-box" style={{ height: '24px', width: '70px' }} />
              <div className="skeleton-box" style={{ height: '24px', width: '60px' }} />
            </div>
            <div className="skeleton-box mt-auto" style={{ height: '38px', width: '100%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
