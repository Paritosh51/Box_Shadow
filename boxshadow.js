import React,{ useState } from "react";
import ReactDOM from "react-dom/client";

function BoxShadow() {
    const [horizontal, setHorizontal] = useState(0);
    const [vertical, setVertical] = useState(0);
    const [blur, setBlur] = useState(0);
    const [spread, setSpread] = useState(0);
    const [shadow, setShadow] = useState("#000000");
    const [shadowColorOpacity, setShadowColorOpacity] = useState(100);
    const [inset, setInset] = useState(false);
    const [borderRadius, setBorderRadius] = useState(0);

    // Convert hex color to rgba
    function hexToRgba(hex, opacity) {
        let r = 0, g = 0, b = 0;
        if (hex.length === 7) {
            r = parseInt(hex.slice(1, 3), 16);
            g = parseInt(hex.slice(3, 5), 16);
            b = parseInt(hex.slice(5, 7), 16);
        }
        return `rgba(${r},${g},${b},${opacity / 100})`;
    }

    const boxShadowValue = `${inset ? "inset " : ""}${horizontal}px ${vertical}px ${blur}px ${spread}px ${hexToRgba(shadow, shadowColorOpacity)}`;

    return (
        <>
        <div className="box-shadow-container">
            <div
                className="box"
                style={{
                    width: 200,
                    height: 200,
                    background: "#fff",
                    boxShadow: boxShadowValue,
                    borderRadius: `${borderRadius}px`,
                    margin: 20
                }}
            >
            </div>
            <div>
            <br/>
            <br/>
            <br/>
            <br />
            <br/>
                <label>
                    Horizontal Shadow
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={horizontal}
                        onChange={e => setHorizontal(Number(e.target.value))}
                    />
                </label>
                <br />
                <label>
                    Vertical Shadow
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={vertical}
                        onChange={e => setVertical(Number(e.target.value))}
                    />
                </label>
                <br />
                <label>
                    Blur Radius
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={blur}
                        onChange={e => setBlur(Number(e.target.value))}
                    />
                </label>
                <br />
                <label>
                    Spread Radius
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={spread}
                        onChange={e => setSpread(Number(e.target.value))}
                    />
                </label>
                <br />
                <label>
                    Shadow Color
                    <input
                        type="color"
                        value={shadow}
                        onChange={e => setShadow(e.target.value)}
                    />
                </label>
                <br />
                <label>
                    Shadow Color Opacity
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={shadowColorOpacity}
                        onChange={e => setShadowColorOpacity(Number(e.target.value))}
                    />
                </label>
                <br/>
                <label>
                    Inset Shadow
                    <input
                        type="checkbox"
                        checked={inset}
                        onChange={e => setInset(e.target.checked)}
                    />
                </label>
                <br />
                <label>
                    Border Radius
                    <input
                        type="range"
                        min="0"
                        max="50%"
                        value={borderRadius}
                        onChange={e => setBorderRadius(Number(e.target.value))}
                    />
                </label>
                
            </div>
            </div>
        </>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<BoxShadow />);