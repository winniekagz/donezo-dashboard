"use client";

import type { ReactNode } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  DashboardLayout,
  Progress,
  Typography,
} from "componentiq";
import {
  ArrowUpRight,
  Clock3,
  Download,
  Inbox,
  Pause,
  Plus,
  Square,
} from "lucide-react";
import {
  analytics,
  collaborators,
  metrics,
  navigation,
  projects,
  sidebarFooter,
} from "./dashboard-data";

const primaryGradient = "bg-[linear-gradient(135deg,var(--primary-900),var(--primary-400))]";
const inverseText = "text-[color:var(--text-inverse)]";

export function DashboardView() {
  return (
    <DashboardLayout
      branding={{
        logo: <Clock3 className="size-5" />,
        title: "Donezo",
      }}
      navigation={{ navigation }}
      showSearch
      showTopNav={false}
      sidebarFooter={sidebarFooter}
      sidebarCTA={{
        title: "Download our Mobile App",
        description: "Get easy in another way",
        action: "Download",
      }}
      sidebarUser={{
        name: "Totok Michael",
        role: "tmichael20@mail.com",
        avatarFallback: "TM",
      }}
      variant="executive"
    >
      <div className="space-y-6">
        <DashboardHero />
        <MetricGrid />

        <div className="grid gap-4 xl:grid-cols-[1.35fr_.9fr_.9fr]">
          <ProjectAnalyticsCard />
          <ReminderCard />
          <ProjectsCard />
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.35fr_.9fr_.9fr]">
          <TeamCollaborationCard />
          <ProjectProgressCard />
          <TimeTrackerCard />
        </div>
      </div>
    </DashboardLayout>
  );
}

function DashboardHero() {
  return (
    <Container width="full" variant="secondary" padding="lg" radius="xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Typography as="h1" variant="h2">
            Dashboard
          </Typography>
          <Typography as="p" variant="body2" textColor="muted">
            Plan, prioritize, and accomplish your tasks with ease.
          </Typography>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="contained" startIcon={<Plus className="size-4" />}>
            Add Project
          </Button>
          <Button variant="outlined" startIcon={<Download className="size-4" />}>
            Import Data
          </Button>
        </div>
      </div>
    </Container>
  );
}

function MetricGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Container
          key={metric.label}
          width="full"
          variant={metric.active ? "primary" : "surface"}
          padding="lg"
          radius="lg"
          bordered={!metric.active}
          shadowed
          className={metric.active ? primaryGradient : undefined}
        >
          <div className="flex items-start justify-between gap-3">
            <Typography
              as="p"
              variant="body1"
              weight="semibold"
              className={metric.active ? inverseText : undefined}
            >
              {metric.label}
            </Typography>
            <Button
              size="icon"
              variant="ghost"
              className={metric.active ? inverseText : undefined}
            >
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
          <Typography
            as="p"
            variant="display3"
            weight="semibold"
            className={metric.active ? inverseText : undefined}
          >
            {metric.value}
          </Typography>
          <Typography
            as="p"
            variant="caption"
            textColor={metric.active ? "default" : "success"}
            className={metric.active ? inverseText : undefined}
          >
            {metric.note}
          </Typography>
        </Container>
      ))}
    </div>
  );
}

function SectionShell({ children }: { children: ReactNode }) {
  return (
    <Container width="full" variant="transparent" padding="lg" radius="lg" bordered shadowed>
      {children}
    </Container>
  );
}

function ProjectAnalyticsCard() {
  return (
    <SectionShell>
      <Card>
        <CardHeader>
          <CardTitle>Project Analytics</CardTitle>
          <CardDescription>Current weekly delivery health</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analytics.map(([label, value]) => (
              <Progress key={label} value={value} label={label} showValue />
            ))}
          </div>
        </CardContent>
      </Card>
    </SectionShell>
  );
}

function ReminderCard() {
  return (
    <SectionShell>
      <Card>
        <CardHeader>
          <CardTitle>Reminders</CardTitle>
          <CardDescription>02.00 pm - 04.00 pm</CardDescription>
        </CardHeader>
        <CardContent>
          <Typography as="p" variant="h5">
            Meeting with Arc Company
          </Typography>
        </CardContent>
        <CardContent>
          <Button variant="contained" fullWidth startIcon={<Inbox className="size-4" />}>
            Start Meeting
          </Button>
        </CardContent>
      </Card>
    </SectionShell>
  );
}

function ProjectsCard() {
  return (
    <SectionShell>
      <Card>
        <CardHeader>
          <CardTitle>Project</CardTitle>
          <CardAction>
            <Button variant="outlined" size="sm" startIcon={<Plus className="size-3" />}>
              New
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.map(([name, due, status]) => (
              <Container
                key={name}
                width="full"
                variant="secondary"
                padding="md"
                radius="md"
                bordered
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Typography as="p" variant="body2" weight="semibold">
                      {name}
                    </Typography>
                    <Typography as="p" variant="caption" textColor="muted">
                      Due date: {due}
                    </Typography>
                  </div>
                  <Badge colorStatus={status} variant="pastel">
                    {status}
                  </Badge>
                </div>
              </Container>
            ))}
          </div>
        </CardContent>
      </Card>
    </SectionShell>
  );
}

function TeamCollaborationCard() {
  return (
    <SectionShell>
      <Card>
        <CardHeader>
          <CardTitle>Team Collaboration</CardTitle>
          <CardAction>
            <Button variant="outlined" size="sm" startIcon={<Plus className="size-3" />}>
              Add Member
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {collaborators.map(([name, task, status, statusTone]) => (
              <div key={name} className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
                <Avatar fallback={name.slice(0, 2)} />
                <div className="min-w-0">
                  <Typography as="p" variant="body2" weight="semibold" truncate>
                    {name}
                  </Typography>
                  <Typography as="p" variant="caption" textColor="muted" truncate>
                    Working on {task}
                  </Typography>
                </div>
                <Badge colorStatus={statusTone} variant="pastel">
                  {status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </SectionShell>
  );
}

function ProjectProgressCard() {
  return (
    <SectionShell>
      <Card>
        <CardHeader>
          <CardTitle>Project Progress</CardTitle>
          <CardDescription>Ended project completion</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={41} label="Project ended" showValue />
        </CardContent>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge colorStatus="completed" variant="pastel">
              Completed
            </Badge>
            <Badge colorStatus="success" variant="pastel">
              In Progress
            </Badge>
            <Badge colorStatus="pending" variant="pastel">
              Pending
            </Badge>
          </div>
        </CardContent>
      </Card>
    </SectionShell>
  );
}

function TimeTrackerCard() {
  return (
    <Container
      width="full"
      variant="primary"
      padding="lg"
      radius="lg"
      shadowed
      className={primaryGradient}
    >
      <Typography as="h2" variant="h5" className={inverseText}>
        Time Tracker
      </Typography>
      <Typography as="p" variant="display3" align="center" className={inverseText}>
        01:24:08
      </Typography>
      <div className="flex justify-center gap-3">
        <Button size="icon" variant="secondary">
          <Pause className="size-5" />
        </Button>
        <Button size="icon" variant="destructive">
          <Square className="size-4" />
        </Button>
      </div>
    </Container>
  );
}
