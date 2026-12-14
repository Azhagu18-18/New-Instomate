import { Link } from 'react-router-dom';
import { FiSliders, FiX } from 'react-icons/fi';
import { useCompare } from '../context/CompareContext';

export default function CompareBar() {
  const { compareList, removeCompare, clearCompare } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <div
      className="position-fixed bottom-0 start-50 translate-middle-x mb-3 px-3 w-100"
      style={{ maxWidth: '820px', zIndex: 1030 }}
    >
      <div
        className="rounded-4 p-3 d-flex flex-wrap align-items-center justify-content-between gap-2 shadow-lg"
        style={{
          backgroundColor: '#071426',
          border: '1px solid rgba(8, 123, 255, 0.5)',
          color: '#FFFFFF'
        }}
      >
        <div className="d-flex align-items-center flex-wrap gap-2">
          <span className="d-inline-flex align-items-center gap-1 fw-semibold small" style={{ color: '#93C5FD' }}>
            <FiSliders /> Compare ({compareList.length}/3):
          </span>
          {compareList.map((p) => (
            <span
              key={p._id}
              className="badge d-inline-flex align-items-center gap-2 py-2 px-2"
              style={{ backgroundColor: '#0B1930', border: '1px solid rgba(197,204,214,0.25)' }}
            >
              <span className="text-truncate" style={{ maxWidth: '140px' }}>{p.title}</span>
              <button
                type="button"
                onClick={() => removeCompare(p._id)}
                className="btn btn-link p-0 text-white"
                aria-label={`Remove ${p.title} from comparison`}
              >
                <FiX size={13} />
              </button>
            </span>
          ))}
        </div>
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            onClick={clearCompare}
            className="btn btn-sm btn-outline-light"
          >
            Clear
          </button>
          <Link to="/compare" className="btn-insomate-primary" style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
            Compare Now
          </Link>
        </div>
      </div>
    </div>
  );
}
