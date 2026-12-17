export function Verwijder({ wat, onClick }: { wat: string; onClick: () => void }) {
  return (
    <button type="button" className="weg" onClick={onClick} aria-label={`Verwijder ${wat}`}>
      ×
    </button>
  );
}
