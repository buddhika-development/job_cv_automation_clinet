import ApplicationFormSection from "./components/layout/ApplicationFormSection";
import ApplicantFormHeaderSection from "./components/layout/ApplicantFormHeaderSection";

export default function Home() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center py-10 px-4">

      {/* the card is widened while the extracted CV details are shown (see data-view in ApplicantResultSection) */}
      <div className="w-full max-w-[500px] has-[[data-view=result]]:max-w-[820px] transition-[max-width] duration-300 bg-zinc-900/70 p-6 sm:p-10 border-dashed border-[1px] border-zinc-500 rounded-2xl">
        {/* application form header-section */}
        <ApplicantFormHeaderSection />

        {/* apllciant form section */}
        <div className="mt-5">
          <ApplicationFormSection />
        </div>
      </div>

    </div>
  );
}
