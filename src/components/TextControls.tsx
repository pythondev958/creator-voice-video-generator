import type { CanvasText, TextColorId } from "../types";
import { textColors } from "../utils/animationTemplates";

type TextControlsProps = {
  text: CanvasText;
  onChange: (text: CanvasText) => void;
};

const colorLabels: Record<TextColorId, string> = {
  white: "White",
  "light-grey": "Light grey",
  "soft-gold": "Soft gold",
  "light-green": "Light green",
};

export function TextControls({ text, onChange }: TextControlsProps) {
  const updateField = (field: keyof CanvasText, value: string) => {
    onChange({ ...text, [field]: value });
  };

  return (
    <section className="panel-section">
      <div className="section-heading">
        <span>02</span>
        <h2>Text settings</h2>
      </div>

      <label className="field">
        <span>Main heading</span>
        <textarea
          rows={2}
          value={text.title}
          onChange={(event) => updateField("title", event.target.value)}
        />
      </label>

      <label className="field">
        <span>Sub heading</span>
        <textarea
          rows={2}
          value={text.subtitle}
          onChange={(event) => updateField("subtitle", event.target.value)}
        />
      </label>

      <label className="field">
        <span>Footer</span>
        <textarea
          rows={2}
          value={text.footer}
          onChange={(event) => updateField("footer", event.target.value)}
        />
      </label>

      <div className="color-grid" aria-label="Text color">
        {(Object.keys(textColors) as TextColorId[]).map((colorId) => (
          <button
            key={colorId}
            className={text.color === colorId ? "color-button selected" : "color-button"}
            onClick={() => onChange({ ...text, color: colorId })}
            title={colorLabels[colorId]}
          >
            <span style={{ backgroundColor: textColors[colorId] }} />
            {colorLabels[colorId]}
          </button>
        ))}
      </div>
    </section>
  );
}


