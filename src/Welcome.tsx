import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import landImage from "@/assets/langimage.jpg";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen w-full">
      <div className="hidden w-1/2 bg-black lg:block relative">
        <img
          src={landImage}
          alt="National Assembly Building"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-10 left-10 text-white p-6">
          <h2 className="text-3xl font-bold mb-2">National Assembly</h2>
          <p className="text-lg opacity-90">Federal Republic of Nigeria</p>
        </div>
      </div>
      <div className="flex w-full flex-col justify-center px-8 lg:w-1/2 lg:px-20 bg-background">
        <div className="mx-auto w-full max-w-md space-y-8">
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight lg:text-4xl text-primary">
              Re-validation Exercise
            </h1>
            <p className="text-muted-foreground">
              Federal Government / National Assembly
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
              <p className="text-sm text-muted-foreground mb-4">
                Please ensure you have all necessary documents ready before
                proceeding with the re-validation process.
              </p>
              <Button
                className="w-full text-lg py-6"
                size="lg"
                onClick={() => navigate("/form")}
              >
                Start Re-validation
              </Button>
            </div>
          </div>

          <div className="text-center text-xs text-muted-foreground mt-8">
            &copy; {new Date().getFullYear()} Federal Government of Nigeria. All
            rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
