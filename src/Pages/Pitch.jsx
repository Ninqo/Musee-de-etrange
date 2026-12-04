export default function Pitch(){
    return (
        <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1rem" }}>
            <h1>Page Pitch</h1>
                        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0b0d12",
          borderRadius: "12px",
          overflow: "hidden",
          marginTop: "1.5rem",
        }}>
            <video
          src="/PitchNuitInfo.mp4"
          controls
          preload="metadata"
          playsInline
          style={{
            width: "100%",
            maxHeight: "80vh",
            height: "auto",
            objectFit: "contain",
            display: "block",
          }}
        ></video>
            </div>
        </section>
    );
}

