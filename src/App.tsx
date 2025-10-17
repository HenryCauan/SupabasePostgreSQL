import { useEffect, useState } from "react";
import { getUsers } from "./services/api";

type User = {
  name: string;
  age: number;
  phone: string;
  email: string;
}
const App = () => {
  const [isUser, setIsUser] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getUsers();
      setIsUser(data);
    };
    fetchUsers();
  }, [isUser]);

  return (
    <>
      <main className="w-full h-screen flex flex-col gap-12 justify-center items-center">
        <section>
          <h1 className="font-black">Banco de Dados - Back + Front</h1>
        </section>
        <section className="">
          <div className="overflow-x-auto border border-neutral-200 bg-white/80">
            <table className="min-w-[350px] w-full text-left text-sm font-medium">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100">
                  <th className="py-3 px-6 text-black font-semibold">Name</th>
                  <th className="py-3 px-6 text-black font-semibold">Age</th>
                  <th className="py-3 px-6 text-black font-semibold">Phone</th>
                  <th className="py-3 px-6 text-black font-semibold">Email</th>
                </tr>
              </thead>
              {isUser.map((item) => (
                <tbody>
                <tr className="hover:bg-neutral-50 transition-colors duration-200 border-b border-neutral-200 last:border-none">
                  <td className="py-3 px-6 text-neutral-800">{item.name}</td>
                  <td className="py-3 px-6 text-neutral-800">{item.age}</td>
                  <td className="py-3 px-6 text-neutral-800">{item.phone}</td>
                  <td className="py-3 px-6 text-neutral-800">
                    {item.email}
                  </td>
                </tr>
              </tbody>
              ))}
            </table>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
