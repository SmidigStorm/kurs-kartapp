export function Home({ incidentCount }: { incidentCount: number }) {
  return (
    <div className="home">
      <h1>
        <svg viewBox="0 0 600 130" role="img" aria-label="Vektor">
          <path
            className="logo-letters"
            d="M8 10l38 104 38-104M176 18h-66v94h66M110 65h56M204 8v114M272 10l-60 56 64 56M290 18h88M334 18v104M412 18h52l20 20v54l-20 20h-52l-20-20V38zM514 122V18h54l18 18v22l-18 16h-46l64 48"
          />
          <path className="logo-cut" d="M0 60h600" />
          <path className="logo-line" d="M300 63h300" />
        </svg>
      </h1>
      <p>
        {incidentCount} traffic {incidentCount === 1 ? 'incident' : 'incidents'} in Oslo now. Select a place
        on the map to report one more.
      </p>
      <a className="primary" href="#map">
        Open the map
      </a>
    </div>
  );
}
