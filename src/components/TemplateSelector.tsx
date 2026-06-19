import type { TemplateId } from "../types";
import { templateOptions } from "../utils/animationTemplates";

type TemplateSelectorProps = {
  selectedTemplate: TemplateId;
  onChange: (template: TemplateId) => void;
};

export function TemplateSelector({
  selectedTemplate,
  onChange,
}: TemplateSelectorProps) {
  return (
    <section className="panel-section">
      <div className="section-heading">
        <span>03</span>
        <h2>Template</h2>
      </div>

      <div className="template-list">
        {templateOptions.map((template) => (
          <button
            className={
              selectedTemplate === template.id
                ? "template-option selected"
                : "template-option"
            }
            key={template.id}
            onClick={() => onChange(template.id)}
          >
            <span className={`template-swatch ${template.id}`} />
            <span>
              <strong>{template.name}</strong>
              <small>{template.description}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

