import Card from "../components/Card";

export default function Dashboard() {
  return (
    <main>
      <h1>Dashboard</h1>

      <div style={{ display: "flex" }}>
        <Card title="Total Interns" value={25} />
        <Card title="Total Trainers" value={5} />
        <Card title="Total Tasks" value={12} />
      </div>
    </main>
  );
}