import './globals.css';
export const metadata = {
  title: 'CheapPlan — Find the cheapest ACA plans',
  description: 'Enter ZIP, age, income to see the top 3 cheapest ACA plans for your area. Official links, no brokers.'
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="app">
            <div>
              <h1>CheapPlan</h1>
              <div className="small">Find the cheapest ACA plans in seconds</div>
            </div>
            <nav><a href="/about">About</a></nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
