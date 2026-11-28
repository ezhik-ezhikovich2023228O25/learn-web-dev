import { Fragment } from "react";

export default function StepperBar({ steps }) {
  return (
    <section className="stepper-bar" aria-label="Этапы записи">
      <div className="container stepper-bar__inner">
        <ol className="stepper-list">
          {steps.map((step, index) => (
            <Fragment key={step.id}>
              <li
                className={`stepper-item stepper-item--${step.status}`}
                aria-current={step.status === "current" ? "step" : undefined}
              >
                <span className="stepper-item__badge" aria-hidden={step.status === "completed"}>
                  {step.status === "completed" ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2.5 6.2L5 8.7L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </span>
                <span className="stepper-item__label">{step.label}</span>
              </li>
              {index < steps.length - 1 && (
                <li className="stepper-item__divider" aria-hidden="true" />
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}