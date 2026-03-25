import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function BlogFloor({ isActive }: { isActive: boolean }) {
    // Typewriter effect simulation via Framer stagger could be done, but pure CSS is cleaner
    return (
        <div className="w-full h-full relative bg-gray-50 flex items-center justify-center overflow-hidden">
            {/* Paper Texture Background */}
            <div className="absolute inset-0 z-0 opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8cGF0aCBkPSJNMCAwdjRoNHYtNEgweiBNMSAxYTIgMiAwIDAgMSAyIDIgMiAyIDAgMCAxLTIgMnYtNG0yIDBhMiAyIDAgMCAxIDIgMiAyIDAgMCAxLTIgMnYtNE0xIDNhMiAyIDAgMCAxIDIgMiAyIDAgMCAxLTIgMnYtNG0yIDBhMiAyIDAgMCAxIDIgMiAyIDAgMCAxLTIgMnYtNE0wIDEuNWgwLjV2MWgtMC41em0yIDBoMC41djFoLTAuNXoiIGZpbGw9IiNlNWU1ZTUiIGZpbGwtb3BhY2l0eT0iMC41IiAvPjwvc3ZnPg==')] mix-blend-multiply" />

            <div className="container-main relative z-10 w-full flex flex-col items-center">
                <motion.div
                    className="max-w-4xl w-full bg-white p-8 md:p-16 shadow-2xl relative border-l-4 border-gray-800"
                    initial={{ opacity: 0, y: 50, rotate: 2 }}
                    animate={isActive ? { opacity: 1, y: 0, rotate: -1 } : { opacity: 0, y: 50, rotate: 2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="absolute top-4 right-4 text-gray-300 font-spectral text-sm">
                        Vol. XIV
                    </div>

                    <h2 className="text-4xl md:text-6xl font-spectral font-bold text-gray-900 mb-8 border-b-2 border-gray-100 pb-6 inline-block">
                        The Chronicle
                    </h2>

                    <div className="text-lg md:text-xl font-spectral text-gray-700 leading-relaxed mb-10 space-y-4">
                        <p>
                            Words have the power to construct worlds and deconstruct realities.
                            Read our blog to know what runs in the minds of the people of the Circle. If you are a student of NIT Durgapur, you too are a part of it so feel free to post your exciting ideas there. Or check out the Darkest White to read the write ups of your seniors.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Link to="/blog" className="px-8 py-3 bg-gray-900 text-white font-spectral hover:bg-gray-800 transition-colors shadow-lg">
                            Read the Blog
                        </Link>
                        <a href="https://darkestwhiteblog.wordpress.com/" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-white border border-gray-300 text-gray-900 font-spectral hover:bg-gray-50 transition-colors">
                            Darkest White Archive
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
