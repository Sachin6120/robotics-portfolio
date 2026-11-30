import Image from 'next/image'

import { CaseStudyFooter } from '@/components/case-study-footer'
import { ProjectNav } from '@/components/project-nav'
import { Badge } from '@/components/ui/badge'

const repo = 'https://github.com/Sachin6120/ur5e-robotiq-pickplace'
const evidenceCommit = '811c622dad8c1f0c77ea71c9bccd11981fc5c2f9'
const evidence = `${repo}/tree/${evidenceCommit}/docs/chunk_safety/evidence`

const figures = [
  {
    src: '/ur5e/cs4r_measured_acceleration_windows.png',
    alt: 'Raw and smoothed sampled controller-reference acceleration windows in paired CS4R runs',
    title: 'Integrated acceleration comparison',
    caption: 'Sampled six-joint controller-reference acceleration at replacement windows; a command-stream measure.',
  },
  {
    src: '/ur5e/cs4r_paired_reductions.png',
    alt: 'Three paired integrated controller-reference acceleration reductions',
    title: 'Paired reduction',
    caption: 'Three CS4R pairs reduced worst-window reference acceleration by 93.563–94.289%; mean 93.949%.',
  },
  {
    src: '/ur5e/cs4r_accepted_trajectory_clearance.png',
    alt: 'Sampled model-based clearance of accepted CS4R trajectories',
    title: 'Accepted trajectory clearance',
    caption: 'Sampled-state, capsule-model clearance; minimum 91.005 mm. The rejected I2 proposal is excluded.',
  },
  {
    src: '/ur5e/cs4r_unsafe_replacement_and_f1.png',
    alt: 'Offline unsafe replacement rejection and live measured rest of the accepted trajectory',
    title: 'Rejection and fallback',
    caption: 'Negative predicted clearance belongs to a rejected proposal. The accepted active trajectory reached measured rest.',
  },
  {
    src: '/ur5e/cs4r_optimization_performance.png',
    alt: 'Offline geometry filter benchmark and separate live candidate preparation timing',
    title: 'Optimization performance',
    caption: 'Offline paired median filter latency fell 38–50%. Distinct live maximum preparation time: 1.285377 s.',
  },
]

const metrics = [
  ['93.95%', 'Mean reference acceleration reduction', 'Three paired integrated CS4R comparisons'],
  ['33', 'Qualified Gazebo runs', '15 CS12R + 9 CS3R + 9 CS4R'],
  ['38–50%', 'Lower median geometry latency', 'Separate offline paired benchmark'],
]

const results = [
  ['13', 'Robot links represented by conservative capsules'],
  ['6 / 6', 'Unsafe replacement fallbacks reached measured rest'],
  ['38', 'Exact numerical equivalence comparisons: 34 candidates + 4 fallbacks'],
  ['244 / 244', 'Final production regression entries passed'],
]

const stills = [
  ['/ur5e/ur5e_robot_model.png', 'UR5e robot model in RViz', 'Robot model'],
  ['/ur5e/ur5e_geometric_mode1.png', 'Green conservative capsule enclosures around the UR5e model in RViz', '13-link capsule approximation'],
  ['/ur5e/ur5e_safety_zone.png', 'Red virtual keep-out box and green capsules in RViz', 'Virtual keep-out zone'],
]

export function RoboticsCaseStudy() {
  return (
    <main className="page-canvas overflow-hidden">
      <ProjectNav
        links={[
          { label: 'Tracks', href: '#tracks', className: 'sm:inline' },
          { label: 'Architecture', href: '#architecture', className: 'md:inline' },
          { label: 'Evidence', href: '#evidence', className: 'lg:inline' },
          { label: 'Limits', href: '#limitations', className: 'xl:inline' },
        ]}
        githubHref={repo}
      />

      <section id="top" className="hero-ambient relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Flagship research project · Gazebo simulation</p>
          <h1 className="heading-gradient max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-6xl">Safe Physical AI Manipulation — UR5e Research Testbed</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-foreground/90">A UR5e with a simulated parallel-jaw gripper for perception-guided pick and place and a separate study of synthetic action-chunk execution with geometric validation.</p>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">The first track turns RGB-D observations into collision-aware manipulation. The second smooths synthetic joint-command replacements, screens virtual-zone clearance and dynamic feasibility, and measures accepted execution in Gazebo. They share robot and telemetry infrastructure, but are separate qualifications.</p>
          <div className="flex flex-wrap gap-2">{['ROS 2 Jazzy', 'Gazebo Harmonic', 'MoveIt 2', 'ros2_control', 'OpenCV', 'TF2', 'Python', 'C++'].map((item) => <Badge key={item} variant="outline" className="tech-pill font-mono">{item}</Badge>)}</div>
          <div className="flex flex-wrap gap-3 text-sm font-medium">
            <a className="rounded-lg bg-primary px-5 py-3 text-primary-foreground hover:opacity-90" href={repo} target="_blank" rel="noreferrer">GitHub repository</a>
            <a className="rounded-lg border border-border px-5 py-3 hover:border-primary/50" href={evidence} target="_blank" rel="noreferrer">Experimental evidence</a>
          </div>
        </div>
        <figure className="glass-panel top-highlight overflow-hidden rounded-xl">
          <div className="relative aspect-[4/3] bg-[#090c12]"><Image src="/ur5e/ur5e_safety_zone.png" alt="RViz illustration of the UR5e, green conservative link capsules and a red virtual keep-out zone" fill sizes="(min-width: 1024px) 40vw, 95vw" className="object-contain" priority /></div>
          <figcaption className="border-t px-4 py-3 text-sm text-muted-foreground">RViz model and virtual zone illustration; this still is not a qualification measurement.</figcaption>
        </figure>
      </section>

      <section className="border-y bg-background/40"><div className="mx-auto grid max-w-7xl gap-4 px-5 py-8 md:grid-cols-3 md:px-8">
        {metrics.map(([value, label, detail]) => <div key={label} className="glass-panel rounded-xl p-5"><p className="metric-glow text-3xl font-semibold text-primary md:text-4xl">{value}</p><p className="mt-3 font-medium">{label}</p><p className="mt-1 text-sm text-muted-foreground">{detail}</p></div>)}
      </div></section>

      <section id="tracks" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-8">
        <div className="mb-8 max-w-3xl space-y-4"><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Research tracks</p><h2 className="text-3xl font-semibold md:text-5xl">Two questions, one instrumented testbed.</h2></div>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass-panel rounded-xl p-6 md:p-8"><p className="font-mono text-xs uppercase tracking-wide text-primary">Perception-guided manipulation</p><h3 className="mt-3 text-2xl font-semibold">From observed target to placed object</h3><p className="mt-4 leading-relaxed text-muted-foreground">RGB-D position and axial yaw drive a repeatable pregrasp, MoveIt 2 planning and explicit PlanningScene contact, attachment and release. Scene-A and D1–D3 planar pose cases passed in simulation; worst reported perception position error: 1.613 mm.</p><div className="mt-6 space-y-2">{['RGB-D image + depth', 'World-frame XYZ + axial yaw via TF2', 'MoveIt 2 grasp, transport and place planning', 'PlanningScene attachment and contact lifecycle'].map((step) => <p key={step} className="border-l-2 border-primary/50 pl-4 text-sm">{step}</p>)}</div></article>
          <article className="glass-panel rounded-xl p-6 md:p-8"><p className="font-mono text-xs uppercase tracking-wide text-primary">Synthetic action-chunk execution</p><h3 className="mt-3 text-2xl font-semibold">Smooth, screen and execute replacements</h3><p className="mt-4 leading-relaxed text-muted-foreground">A separate synthetic command source supplies replacement chunks. Quintic seam smoothing is followed by conservative capsule/zone clearance and dynamic checks before accepted commands reach Gazebo. Unsafe replacements are withheld while a validated active tail continues.</p><div className="mt-6 space-y-2">{['Synthetic joint action chunks', 'Quintic replacement-seam smoothing', '13-link capsule / virtual-zone and dynamics checks', 'Accept replacement or validate the active-tail fallback'].map((step) => <p key={step} className="border-l-2 border-primary/50 pl-4 text-sm">{step}</p>)}</div></article>
        </div>
      </section>

      <section id="architecture" className="scroll-mt-20 border-y bg-background/40"><div className="mx-auto max-w-7xl space-y-8 px-5 py-20 md:px-8">
        <div className="max-w-3xl space-y-4"><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">System architecture</p><h2 className="text-3xl font-semibold md:text-5xl">Shared execution, distinct inputs.</h2><p className="leading-relaxed text-muted-foreground">Both tracks use the UR5e with a simulated parallel-jaw gripper and measured telemetry. The perception pipeline does not feed the qualified synthetic chunk source.</p></div>
        <div className="grid gap-4 lg:grid-cols-2"><div className="glass-panel rounded-xl p-5"><p className="font-mono text-xs text-primary">Manipulation track</p><p className="mt-3 leading-relaxed">RGB-D → object pose / TF2 → MoveIt 2 + PlanningScene → arm and gripper commands</p></div><div className="glass-panel rounded-xl p-5"><p className="font-mono text-xs text-primary">Chunk track</p><p className="mt-3 leading-relaxed">Synthetic chunks → quintic smoothing → geometric + dynamic gates → accepted chunk or active-tail fallback</p></div></div>
        <div className="glass-panel rounded-xl p-5 text-center"><p className="font-mono text-xs text-primary">Shared validation infrastructure</p><p className="mt-2 leading-relaxed">Gazebo Harmonic + ros2_control → controller reference, joint state, loopback and object-behavior analysis</p></div>
        <div className="grid gap-4 md:grid-cols-3">{stills.map(([src, alt, title]) => <figure key={src} className="glass-panel overflow-hidden rounded-xl"><div className="relative aspect-video bg-[#090c12]"><Image src={src} alt={alt} fill sizes="(min-width: 768px) 30vw, 95vw" className="object-contain" /></div><figcaption className="border-t p-3 text-sm text-muted-foreground">{title} · illustrative RViz still</figcaption></figure>)}</div>
      </div></section>

      <section id="evidence" className="mx-auto max-w-7xl scroll-mt-20 space-y-10 px-5 py-20 md:px-8">
        <div className="max-w-3xl space-y-4"><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Quantitative results and experimental evidence</p><h2 className="text-3xl font-semibold md:text-5xl">Measured outcomes, with their boundaries.</h2><p className="leading-relaxed text-muted-foreground">The 33 valid runs are three separate successful campaigns. Earlier failed attempts remain documented in the source repository. Clearance values are sampled/model-based; acceleration values describe sampled controller references.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{results.map(([value, label]) => <div key={label} className="glass-panel rounded-xl p-5"><p className="metric-glow text-2xl font-semibold text-primary">{value}</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{label}</p></div>)}</div>
        <div className="grid gap-6 lg:grid-cols-2">{figures.map(({ src, alt, title, caption }) => <figure key={src} className="glass-panel overflow-hidden rounded-xl"><div className="relative aspect-[16/10] bg-white"><Image src={src} alt={alt} fill sizes="(min-width: 1024px) 42vw, 95vw" className="object-contain" /></div><figcaption className="space-y-1 border-t p-4"><p className="font-medium">{title}</p><p className="text-sm leading-relaxed text-muted-foreground">{caption}</p></figcaption></figure>)}</div>
        <div className="glass-panel rounded-xl p-6 md:p-8"><h3 className="text-xl font-semibold">Original D3 pick-and-place demonstration</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Stage-2D perception-guided manipulation at +30 mm X, −30 mm Y and +45° yaw. This demonstration is separate from the synthetic chunk qualification.</p><div className="relative mx-auto mt-5 aspect-video max-w-3xl overflow-hidden rounded-lg bg-[#090c12]"><Image src="/ur5e/d3_demo.gif" alt="Original D3 Gazebo pick-and-place demonstration with the UR5e" fill unoptimized sizes="(min-width: 768px) 768px, 95vw" className="object-contain" /></div></div>
        <div className="flex flex-wrap gap-4 text-sm text-primary"><a href={evidence} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">Inspect the public evidence package</a><a href={`${repo}/blob/${evidenceCommit}/docs/chunk_safety/PORTFOLIO_REPRODUCIBILITY.md`} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">Read the reproducibility audit</a><a href={`${repo}/blob/main/docs/evidence/validation_summary.csv`} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">View manipulation case metrics</a></div>
      </section>

      <section id="limitations" className="scroll-mt-20 border-y bg-background/40"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:px-8 lg:grid-cols-[.7fr_1.3fr]"><div className="space-y-4"><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Research limitations</p><h2 className="text-3xl font-semibold md:text-5xl">What the evidence supports.</h2></div><ul className="list-disc space-y-4 pl-5 leading-relaxed text-muted-foreground"><li>Manipulation qualification covers one target and planar XY/yaw changes; it does not establish arbitrary 3D pose or multi-object performance.</li><li>Action chunks are synthetic. No learned VLA or ACT policy was executed, and the two tracks were not qualified as an end-to-end policy system.</li><li>Geometric screening happens during preparation; the campaigns do not establish real-time filtering or a hard control-loop deadline.</li><li>Clearance is sampled against a conservative model and declared virtual zone. The results do not establish continuous physical safety, hardware validation or safety certification.</li></ul></div></section>
      <CaseStudyFooter bottomLeft="UR5e / Safe Physical AI Manipulation" bottomRight="ROS 2 Jazzy · Gazebo Harmonic" />
    </main>
  )
}
