import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FIVE_STAGE_ENGAGEMENT, PRICING_GUIDE_TABLE } from "@/data/gronxData";

export default function PricingProcessContent() {
  return (
    <div className="bg-white text-black">
      {/* Hero Banner */}
      <section className="bg-white border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                How We Work &amp; What It Costs
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-950 tracking-tight leading-[1.14]">
              Clear process. Clear cost. No surprises.
            </h1>

            <p className="text-base sm:text-lg text-black/70 leading-relaxed">
              Every engagement starts with a free 30-minute discovery call and
              a fixed-scope proposal—so you know the exact cost, milestones,
              and deliverables before you commit.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-800 transition-colors"
              >
                Book a Free Call for a Quote
                <IconArrowRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Stage Engagement */}
      <section className="bg-teal-50/40 border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                5 Stages
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-950">
              How an Engagement Runs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FIVE_STAGE_ENGAGEMENT.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl bg-white border border-teal-100 p-5 shadow-xs space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-teal-700 text-white font-extrabold text-xs">
                  {stage.step}
                </span>
                <h3 className="text-base font-extrabold text-teal-950">
                  {stage.title}
                </h3>
                <p className="text-sm text-black/70 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Guide & Payment Terms */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-950">
              Investment Guide (USD, Starting Points)
            </h2>
            <div className="rounded-2xl bg-white border border-teal-200 overflow-hidden shadow-xs">
              <Table>
                <TableHeader>
                  <TableRow className="bg-teal-900 hover:bg-teal-900 border-teal-800">
                    <TableHead className="text-white font-bold px-5 py-3.5">
                      Service
                    </TableHead>
                    <TableHead className="text-white font-bold px-5 py-3.5">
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

          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-teal-50/70 border border-teal-200 p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-extrabold text-teal-950">
              Terms &amp; Transparency
            </h3>
            <div className="space-y-3 text-sm text-black/75 leading-relaxed">
              <p>
                <strong className="text-teal-900">What affects the final price:</strong>{" "}
                number of countries and territories, team size, travel needs and
                how much hands-on support you want. Advertising spend and travel
                are billed separately.
              </p>
              <p>
                <strong className="text-teal-900">Payment terms:</strong> 50% at
                the start, 25% at the midpoint and 25% on delivery, billed in
                USD. We may offer an optional success-based fee on top of a base
                fee, but never instead of one.
              </p>
              <p>
                <strong className="text-teal-900">Where your investment goes:</strong>{" "}
                senior consultant time, local partner support, travel for
                on-ground work, tools and reporting. We explain this in every
                proposal.
              </p>
            </div>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
            >
              Receive a No-Obligation Quote
              <IconArrowRight className="w-4 h-4 text-white" stroke={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
