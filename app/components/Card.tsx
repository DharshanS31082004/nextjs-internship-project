type CardProps = {
  title: string;
  value: number;
};

export default function Card({ title, value }: CardProps) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      margin: "10px",
      borderRadius: "10px",
      width: "200px"
    }}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}