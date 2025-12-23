import FlexWrapper from "../../app/components/shared/FlexWrapper";
import { Sheet, SheetContent } from "../../app/components/ui/sheet";
import type { WorkfairItem } from "../../app/lib/types/dashboard.type";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { DialogTitle, DialogDescription } from "@radix-ui/react-dialog";

type ViewSheetProps = {
  open: boolean;
  openChange: (value: boolean) => void;
  values?: WorkfairItem;
};

const WorkFairSheet: React.FC<ViewSheetProps> = ({
  values,
  open,
  openChange,
}) => {
  const capitalize = (str?: string) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
  return (
    <>
      <Sheet open={open} onOpenChange={openChange}>
        <SheetContent className=" w-[50%] p-5 overflow-y-scroll">
          <VisuallyHidden>
            <DialogTitle>Workfair Details</DialogTitle>
            <DialogDescription>
              Details about the selected workfair item.
            </DialogDescription>
          </VisuallyHidden>

          <FlexWrapper
            className=" w-full pt-10"
            direction="flex-col"
            gap="gap-8"
          >
            <FlexWrapper className="w-full" justify="justify-between">
              <p className=" text-lg font-semibold">Status :</p>
              <p
                className={` text-md font-bold text-cherryRed ${values?.status === "completed" ? "text-green-700" : values?.status === "cancelled" ? "text-cherryRed" : "text-orange-500"}`}
              >
                <p>{capitalize(values?.status)}</p>
              </p>
            </FlexWrapper>
            <FlexWrapper className="w-full" justify="justify-between">
              <p className=" text-lg font-semibold">Registrations :</p>
              <p className=" text-lg font-bold ">{values?.registrations}</p>
            </FlexWrapper>
            {/* <FlexWrapper className="w-full" justify="justify-between">
              <p className=" text-lg font-semibold">Applications :</p>
              <p className=" text-lg font-bold ">{values?.applications}</p>
            </FlexWrapper> */}
            {/* Testimonial Section */}
            <FlexWrapper
              className="w-full"
              justify="justify-start"
              direction="flex-col"
            >
              <p className="text-lg font-semibold">Testimonials :</p>

              {values?.testimonial && values.testimonial.trim() !== "" ? (
                values.testimonial
                  .split(",")
                  .map((link: string, index: number) => {
                    const cleanLink = link.trim();

                    const isURL =
                      cleanLink.startsWith("http://") ||
                      cleanLink.startsWith("https://");

                    return (
                      <a
                        key={index}
                        className="underline text-blue-500 break-words"
                        href={isURL ? cleanLink : undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {isURL ? cleanLink : "View Details"}
                      </a>
                    );
                  })
              ) : (
                <p>-</p>
              )}
            </FlexWrapper>

            <FlexWrapper className="w-full" justify="justify-between">
              <p className=" text-lg font-semibold">Co-Ordinators :</p>
              <p className=" text-lg font-bold ">{values?.co_ordinators}</p>
            </FlexWrapper>
          </FlexWrapper>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default WorkFairSheet;
