"use client"

import { Box, Line, Say, Scribble, Sheet } from "@/components/yendidii-sketches"

const PURPLE = "#7E22CE"
const steps = [
  { title: "Capture", note: "Photo or file" },
  { title: "Extract", note: "Merchant, date, total" },
  { title: "Categorize", note: "Suggest a category" },
  { title: "Review", note: "Person can correct" },
  { title: "Report", note: "Spending and tax" },
]

export function SnapcietPositioningSketch() {
  return (
    <Sheet width={820} height={520} minWidth={620} label="Positioning map. Paper receipts and spreadsheets are manual. Accounting software is powerful but heavy. Snapciet aims for automatic capture that stays simple for freelancers and small businesses.">
      <Line x1={410} y1={55} x2={410} y2={475} />
      <Line x1={70} y1={265} x2={750} y2={265} />
      <Say x={410} y={38} anchor="middle" bold>Simple to use</Say>
      <Say x={410} y={505} anchor="middle" bold>Takes expertise</Say>
      <Say x={70} y={250} bold>Manual</Say>
      <Say x={750} y={250} anchor="end" bold>Automatic</Say>
      <Box x={105} y={95} w={210} h={70} r={34} />
      <Say x={210} y={138} anchor="middle">Paper and shoeboxes</Say>
      <Box x={105} y={345} w={210} h={70} r={34} />
      <Say x={210} y={388} anchor="middle">Spreadsheets</Say>
      <Box x={500} y={345} w={220} h={70} r={34} />
      <Say x={610} y={388} anchor="middle">Accounting software</Say>
      <Box x={480} y={80} w={255} h={100} r={48} fill="#F5EAFD" stroke={PURPLE} />
      <Say x={607} y={124} anchor="middle" size={28} color={PURPLE} bold>Snapciet</Say>
      <Say x={607} y={154} anchor="middle" size={20} color={PURPLE}>snap it, then review it</Say>
    </Sheet>
  )
}

export function SnapcietFlowSketch() {
  return (
    <Sheet width={1000} height={250} minWidth={820} label="Core flow: capture a receipt, extract its details, categorize it, let a person review it, then use it in spending and tax reports.">
      <Say x={24} y={38} size={26} bold>One receipt, from paper to report</Say>
      {steps.map((s, i) => {
        const x = 24 + i * 194
        return (
          <g key={s.title}>
            <Box x={x} y={78} w={160} h={110} fill={s.title === "Review" ? "#F5EAFD" : "#FFFFFF"} stroke={s.title === "Review" ? PURPLE : undefined} />
            <Say x={x + 80} y={122} anchor="middle" size={25} bold color={s.title === "Review" ? PURPLE : undefined}>{s.title}</Say>
            <Say x={x + 80} y={154} anchor="middle" size={18}>{s.note}</Say>
            {i < steps.length - 1 ? <Line x1={x + 163} y1={133} x2={x + 190} y2={133} color={PURPLE} arrow /> : null}
          </g>
        )
      })}
    </Sheet>
  )
}

export function SnapcietDashboardSketch() {
  return (
    <Sheet width={1000} height={560} minWidth={820} label="Dashboard layout sketch with navigation on the left, summary cards on top, a large upload area, a spending chart, recent receipts and reminders.">
      <Box x={30} y={25} w={940} h={480} r={14} fill="#FFFFFF" />
      <Line x1={210} y1={25} x2={210} y2={505} />
      <Say x={55} y={70} size={25} color={PURPLE} bold>Snapciet</Say>
      {["Dashboard", "Receipts", "Expenses", "Reports", "Prepare Taxes", "Settings"].map((n, i) => <Say key={n} x={55} y={125 + i * 48} size={21}>{n}</Say>)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={235 + i * 182} y={50} w={165} h={82} />
          <Scribble x={252 + i * 182} y={78} w={120} rows={2} gap={22} />
        </g>
      ))}
      <Box x={235} y={150} w={440} h={165} fill="#F5EAFD" stroke={PURPLE} />
      <Say x={455} y={228} anchor="middle" size={27} color={PURPLE} bold>Drop receipts here</Say>
      <Say x={455} y={260} anchor="middle" size={20} color={PURPLE}>the main job comes first</Say>
      <Box x={695} y={150} w={250} h={165} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={720 + i * 42} y={280 - (4 - i) * 22 - 25} width={26} height={35 + (4 - i) * 22} fill="#EBD6CC" stroke="#3D251E" strokeWidth="2" />)}
      <Box x={235} y={335} w={440} h={150} />
      <Say x={255} y={370} size={22} bold>Recent receipts</Say>
      {[0, 1, 2].map((i) => <Scribble key={i} x={255} y={398 + i * 28} w={395} rows={1} />)}
      <Box x={695} y={335} w={250} h={150} />
      <Say x={715} y={370} size={22} bold>Reminders</Say>
      <Scribble x={715} y={400} w={205} rows={3} gap={24} />
      <Say x={500} y={540} anchor="middle" size={22} color={PURPLE}>Upload first, summary at a glance, detail one click away</Say>
    </Sheet>
  )
}
