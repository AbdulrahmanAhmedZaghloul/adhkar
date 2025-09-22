import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">أذكاري</h1>
      <nav className="grid md:grid-cols-3 sm:grid-cols-1 gap-4">
        <Link className="block rounded-lg hover:text-gray-800 border-[0.1px] border-gray-300 p-4 hover:bg-gray-50" href="/counter">
          <div className="text-lg font-semibold">عداد الذكر</div>
          <div className="text-sm text-gray-600">احسب عدد مرات ذكرك</div>
        </Link>
        <Link className="block rounded-lg border-[0.1px] border-gray-300 p-4 hover:text-gray-800 hover:bg-gray-50" href="/adhkar">
          <div className="text-lg font-semibold">أذكار الصباح والمساء</div>
          <div className="text-sm text-gray-600">مرتبة مع عداد لكل ذكر</div>
        </Link>
        <Link className="block rounded-lg border-[0.1px] border-gray-300 p-4  hover:text-gray-800 hover:bg-gray-50" href="/duas">
          <div className="text-lg font-semibold">كل الأدعية</div>
          <div className="text-sm text-gray-600">بحث وتصنيف حسب الموضوع</div>
        </Link>
      </nav>
    </main>
  );
}
