export const QuestionProgress = ({
  question = "",
  desc = "",
  currentStep,
  stepsLength,
  percentage,
}: {
  question: string;
  desc?: string;
  currentStep: number;
  stepsLength: number;
  percentage: string;
}) => (
  <>
    <div className="mb-2">
      <p className="text-primary font-bold">{question}</p>
      {/* <p className="mt-3">{desc}</p> */}
      {currentStep <= stepsLength && (
        <div className="mt-5">
          <div className="w-full flex align-middle p-1.5 items-center bg-background rounded-full h-3">
            <div
              className="bg-primary h-1.5 rounded-s-full transition-all duration-300"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <div className="text-sm mt-2 ms-2 opacity-50">{`مرحله ${currentStep} از ${stepsLength}`}</div>
        </div>
      )}
    </div>
  </>
);
