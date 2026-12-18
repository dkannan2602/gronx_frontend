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
import { PROBLEM_SOLUTIONS_TABLE } from "@/data/gronxData";

export default function GrowAfricaContent() {
  return (
    <div className="bg-white text-black">
      {/* Hero Banner */}
      <section className="bg-white border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                Grow Your Business In Africa
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-950 tracking-tight leading-[1.14]">
              Good distributors are held back by the same few problems. We fix
              them.
            </h1>

            <p className="text-base sm:text-lg text-black/70 leading-relaxed">
              If you already sell healthcare products in Africa, you have the
              hardest part: market access and relationships. What usually
              stops the next stage of growth is structure. Here is what we
              see, and how we help.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                href="/services#diagnostic"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-800 transition-colors"
              >
                Start with Business Health Diagnostic
                <IconArrowRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-50 border border-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-teal-900 hover:bg-teal-100 transition-colors"
              >
                Book a Free 30-Min Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem -> Cost -> Solution Table */}
      <section className="bg-teal-50/40 border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                Common Bottlenecks &amp; Fixes
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-950">
              Their Problems, Our Fixes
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
      </section>

      {/* How We Work With You + CTA */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-teal-950 text-white p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2.5 text-center lg:text-left max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
                How We Work With You
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Not sure where your biggest gap is?
              </h2>
              <p className="text-sm sm:text-base text-teal-100 leading-relaxed">
                We start with a Business Health Diagnostic—a 2–3 week review of
                your sales, portfolio, team, finances and territories. You get a
                written gap report and a 12-month plan. Then we work with your
                team to put it into practice.
              </p>
            </div>
            <Link
              href="/contact"
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-teal-950 hover:bg-teal-50 transition-colors"
            >
              Book Diagnostic Call
              <IconArrowRight className="w-4 h-4" stroke={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
