/* eslint-disable @next/next/no-async-client-component */

export default async function Home() {
  const responce = await fetch("https://localhost:44354/College");
  const data = await responce.json();
  console.log(data);
  return (
    <div className="flex min-h-screen w-full bg-zinc-50 dark:bg-black font-sans">
      {data.length}
      {data.map((college: any) => (
        <div key={college.id}>
          <h1>{college.name}</h1>
        </div>
      ))}
      <br />
      Login
    </div>
  );
}
