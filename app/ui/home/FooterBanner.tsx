export default function FooterBanner() {
    return (
        <div className="border-2 border-red-500 max-w-screen h-96 bg-[#324A57] flex items-center justify-center my-10 mx-60 rounded-md">
            {/* <h1 className="text-[#C2D7E2] text-4xl font-bold">Footer</h1> */}
        <div className="w-full h-full">
           <div className="flow-root w-full h-1/3">
                <div className="w-full h-full border-2 border-red-500 ">1</div>
            </div>
            <div className="flow-root w-full h-1/3">
                <div className="w-full h-full border-2 border-red-500">2</div>
            </div>
            <div className="flow-root w-full h-1/3 ">
                <div className="w-full h-full border-2 border-red-500">3</div>
            </div>
        </div>
        </div>
    );
}