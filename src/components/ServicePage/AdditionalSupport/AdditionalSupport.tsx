import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  PRICING_GUIDE_TABLE,
  PROBLEM_SOLUTIONS_TABLE,
  PROCESS_STEPS,
} from "@/data/gronxData";

export default function AdditionalSupport() {
  return (
    <section className="bg-teal-50/40 border-t border-teal-100 py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Problem -> Cost -> Solution Table */}
        <div className="space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-800">
              <span className="text-teal-600 font-black">&gt;</span> Grow Your Business In Africa
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
              Good Distributors Are Held Back by the Same Few Problems. We Fix Them.
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-teal-200 overflow-hidden shadow-xs">
            <Table>
              <TableHeader>
                <TableRow className="bg-teal-900 hover:bg-teal-900 border-teal-800">
                  <TableHead className="text-white font-bold px-5 py-4">
                    The problem you face
                  </TableHead>
                  <TableHead className="text-white font-bold px-5 py-4">
                    What it costs you
                  </TableHead>
                  <TableHead className="text-white font-bold px-5 py-4">
                    How we solve it
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PROBLEM_SOLUTIONS_TABLE.map((row) => (
                  <TableRow
                    key={row.problem}
                    className="border-teal-100 hover:bg-teal-50/60"
                  >
                    <TableCell className="font-semibold text-teal-950 px-5 py-4 whitespace-normal">
                      {row.problem}
                    </TableCell>
                    <TableCell className="text-black/75 px-5 py-4 whitespace-normal">
                      {row.cost}
                    </TableCell>
                    <TableCell className="text-teal-900 font-medium px-5 py-4 whitespace-normal">
                      {row.solution}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Investment Guide (USD) */}
        <div
          id="pricing"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-800">
                <span className="text-teal-600 font-black">&gt;</span> Transparent Pricing
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
                Investment Guide (USD, Starting Points)
              </h2>
            </div>

            <div className="rounded-2xl bg-white border border-teal-200 overflow-hidden shadow-xs">
              <Table>
                <TableHeader>
                  <TableRow className="bg-teal-50 hover:bg-teal-50 border-teal-200">
                    <TableHead className="text-teal-950 font-extrabold px-5 py-3.5">
                      Service
                    </TableHead>
                    <TableHead className="text-teal-950 font-extrabold px-5 py-3.5">
                      Starting range
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PRICING_GUIDE_TABLE.map((item) => (
                    <TableRow
                      key={item.service}
                      className="border-teal-100 hover:bg-teal-50/40"
                    >
                      <TableCell className="font-semibold text-teal-950 px-5 py-3.5">
                        {item.service}
                      </TableCell>
                      <TableCell className="font-bold text-teal-800 px-5 py-3.5">
                        {item.range}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-white border border-teal-200 p-6 sm:p-8 space-y-5 shadow-xs">
            <h3 className="text-xl font-extrabold text-teal-950">
              Pricing &amp; Payment Terms
            </h3>
            <div className="space-y-3 text-sm text-black/75 leading-relaxed">
              <p>
                <strong className="text-teal-900">What affects final price:</strong>{" "}
                number of countries and territories, team size, travel needs and
                how much hands-on support you want. Advertising spend and travel
                are billed separately.
              </p>
              <p>
                <strong className="text-teal-900">Payment terms:</strong> 50% at
                the start, 25% at the midpoint and 25% on delivery, billed in
                USD.
              </p>
              <p>
                <strong className="text-teal-900">A promise we can keep:</strong>{" "}
                We do not guarantee sales figures, because no honest advisor can.
                We promise a proven process, senior people on your project and
                measurable milestones reviewed every month.
              </p>
            </div>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
            >
              Book a Free Call for a Quote
            </Link>
          </div>
        </div>

        {/* Process Summary */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-teal-100 p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
                How An Engagement Runs
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-teal-900 uppercase mt-1">
                Clear Process. Clear Cost. No Surprises.
              </h2>
            </div>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
            >
              Start With Discovery Call
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-teal-50/60 border border-teal-100 p-5"
              >
                <span className="text-xs font-extrabold text-teal-700 uppercase tracking-wider">
                  Step {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-teal-900 uppercase mt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-black/70 mt-1.5">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
