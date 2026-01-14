import { GiCarWheel } from "react-icons/gi";
import {
    FaFacebook,
    FaInstagram,
    FaWhatsapp,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaOilCan,
    FaTools,
    FaBars,
    FaTimes,
} from "react-icons/fa";

import { useState } from "react";
import img from "./assets/about.jpg";

const App = () => {
    const isOficinaOpen = true;
    const [menuOpen, setMenuOpen] = useState(false);
    const phone = 11999999999;

    return (
        <>
            <header className="fixed top-0 left-0 right-0 flex items-center justify-between px-4 sm:px-6 lg:px-[5%] py-3 sm:py-4 bg-white shadow-lg z-50">
                <a
                    href="#"
                    className="text-xl sm:text-2xl font-bold text-gray-900 no-underline whitespace-nowrap"
                >
                    FM Auto Reparo
                </a>

                {/* Menu Hambúrguer para mobile */}
                <button
                    className="md:hidden text-gray-700 focus:outline-none"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menu"
                >
                    {menuOpen ? (
                        <FaTimes className="text-xl" />
                    ) : (
                        <FaBars className="text-xl" />
                    )}
                </button>

                {/* Menu Desktop */}
                <nav className="hidden md:flex gap-4 lg:gap-6 xl:gap-8">
                    <a
                        href="#"
                        className="font-semibold text-gray-900 hover:text-red-700 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                    >
                        Início
                    </a>
                    <a
                        href="#servicos"
                        className="font-semibold text-gray-900 hover:text-red-700 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                    >
                        Serviços
                    </a>
                    <a
                        href="#feedback"
                        className="font-semibold text-gray-900 hover:text-red-700 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                    >
                        Clientes
                    </a>
                    <a
                        href="#sobre"
                        className="font-semibold text-gray-900 hover:text-red-700 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                    >
                        Sobre
                    </a>
                    <a
                        href="#contato"
                        className="font-semibold text-gray-900 hover:text-red-700 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                    >
                        Contato
                    </a>
                </nav>

                {/* Menu Mobile */}
                {menuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden z-40">
                        <nav className="flex flex-col py-4">
                            <a
                                href="#"
                                className="px-6 py-3 font-semibold text-gray-900 hover:text-red-700 hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setMenuOpen(false)}
                            >
                                Início
                            </a>
                            <a
                                href="#servicos"
                                className="px-6 py-3 font-semibold text-gray-900 hover:text-red-700 hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setMenuOpen(false)}
                            >
                                Serviços
                            </a>
                            <a
                                href="#feedback"
                                className="px-6 py-3 font-semibold text-gray-900 hover:text-red-700 hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setMenuOpen(false)}
                            >
                                Clientes
                            </a>
                            <a
                                href="#sobre"
                                className="px-6 py-3 font-semibold text-gray-900 hover:text-red-700 hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setMenuOpen(false)}
                            >
                                Sobre
                            </a>
                            <a
                                href="#contato"
                                className="px-6 py-3 font-semibold text-gray-900 hover:text-red-700 hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setMenuOpen(false)}
                            >
                                Contato
                            </a>
                        </nav>
                    </div>
                )}
            </header>

            <section id="home" className="pt-16 md:pt-20 shadow-md bg-img">
                <article className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
                    <div className="order-2 lg:order-1 space-y-6 sm:space-y-8">
                        <div className="text-center lg:text-left space-y-4">
                            <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                                Mecânica Especializada com Qualidade e Garantia
                            </h1>
                            <p className="text-gray-200 text-sm sm:text-base max-w-2xl lg:max-w-none">
                                Serviços automotivos completos e mão de obra
                                qualificada. Diagnóstico preciso e reparo
                                eficiente para seu veículo.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                            <a
                                href="#servicos"
                                className="inline-flex justify-center items-center bg-red-700 px-5 sm:px-6 py-3 text-white rounded-md font-semibold text-sm hover:bg-red-800 transition-all duration-300"
                            >
                                Nossos Serviços
                            </a>
                            <a
                                href={`https://wa.me/1199999999`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex justify-center items-center gap-2 bg-white px-5 sm:px-6 py-3 text-red-700 rounded-md font-semibold text-sm hover:bg-gray-200 transition-all duration-300"
                            >
                                <FaWhatsapp className="text-base" /> Orçamento
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-md lg:max-w-none mx-auto lg:mx-0">
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                                <span className="text-xl sm:text-2xl">🔧</span>
                                <div>
                                    <div className="font-bold text-white text-sm sm:text-base">
                                        Serviço Bem Feito
                                    </div>
                                    <div className="text-gray-200 text-xs sm:text-sm">
                                        Qualidade garantida
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                                <span className="text-xl sm:text-2xl">⚡</span>
                                <div>
                                    <div className="font-bold text-white text-sm sm:text-base">
                                        Agilidade
                                    </div>
                                    <div className="text-gray-200 text-xs sm:text-sm">
                                        Diagnóstico rápido
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                                <span className="text-xl sm:text-2xl">💰</span>
                                <div>
                                    <div className="font-bold text-white text-sm sm:text-base">
                                        Preço Justo
                                    </div>
                                    <div className="text-gray-200 text-xs sm:text-sm">
                                        Orçamento transparente
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </section>

            <section id="servicos" className="py-12 sm:py-16 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8 sm:mb-10 lg:mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                            Nossos Serviços
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base px-4">
                            Serviços especializados com garantia, peças de
                            qualidade e mão de obra qualificada para seu
                            veículo.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        <div className="flex flex-col justify-between bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="p-4 sm:p-6">
                                <div className="flex items-center mb-3 sm:mb-4">
                                    <div className="bg-red-100 p-2 sm:p-3 rounded-lg">
                                        <FaOilCan className="text-xl sm:text-2xl text-red-700" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 ml-3 sm:ml-4">
                                        Troca de Óleo e Filtros
                                    </h3>
                                </div>
                                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                                    Realizamos a troca completa de óleo do
                                    motor, filtro de óleo, filtro de ar e filtro
                                    de combustível. Utilizamos produtos de alta
                                    qualidade para garantir o melhor desempenho
                                    do seu motor.
                                </p>
                                <ul className="mb-4 sm:mb-6 text-gray-700 text-sm sm:text-base">
                                    <li className="flex items-center mb-2">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Óleo sintético ou mineral
                                    </li>
                                    <li className="flex items-center mb-2">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Filtros originais ou equivalentes
                                    </li>
                                    <li className="flex items-center">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Diagnóstico completo do motor
                                    </li>
                                </ul>
                            </div>

                            <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                                <a
                                    href={`https://wa.me/${phone}?text=Olá! Gostaria de agendar uma troca de óleo e filtros para meu veículo`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full flex items-center justify-center gap-2 bg-red-700 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-md font-semibold text-sm hover:bg-red-800 transition-all duration-300"
                                >
                                    <FaWhatsapp className="text-base sm:text-lg" />
                                    Agendar Serviço
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="p-4 sm:p-6">
                                <div className="flex items-center mb-3 sm:mb-4">
                                    <div className="bg-red-100 p-2 sm:p-3 rounded-lg">
                                        <GiCarWheel className="text-xl sm:text-2xl text-red-700" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 ml-3 sm:ml-4">
                                        Suspensão em Geral
                                    </h3>
                                </div>
                                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                                    Reparo e manutenção completa do sistema de
                                    suspensão. Diagnóstico preciso e
                                    substituição de componentes desgastados para
                                    garantir sua segurança e conforto.
                                </p>
                                <ul className="mb-4 sm:mb-6 text-gray-700 text-sm sm:text-base">
                                    <li className="flex items-center mb-2">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Amortecedores e molas
                                    </li>
                                    <li className="flex items-center mb-2">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Bandagens e coxins
                                    </li>
                                    <li className="flex items-center">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Geometria e balanceamento
                                    </li>
                                </ul>
                            </div>

                            <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                                <a
                                    href={`https://wa.me/${phone}?text=Olá! Gostaria de agendar um serviço de suspensão para meu veículo`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full flex items-center justify-center gap-2 bg-red-700 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-md font-semibold text-sm hover:bg-red-800 transition-all duration-300"
                                >
                                    <FaWhatsapp className="text-base sm:text-lg" />
                                    Agendar Serviço
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="p-4 sm:p-6">
                                <div className="flex items-center mb-3 sm:mb-4">
                                    <div className="bg-red-100 p-2 sm:p-3 rounded-lg">
                                        <FaTools className="text-xl sm:text-2xl text-red-700" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 ml-3 sm:ml-4">
                                        Arrefecimento e Freios
                                    </h3>
                                </div>
                                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                                    Sistema de arrefecimento e freios em
                                    perfeito estado. Troca de fluido, reparo em
                                    radiadores e manutenção completa do sistema
                                    de frenagem para sua segurança.
                                </p>
                                <ul className="mb-4 sm:mb-6 text-gray-700 text-sm sm:text-base">
                                    <li className="flex items-center mb-2">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Pastilhas e discos de freio
                                    </li>
                                    <li className="flex items-center mb-2">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Fluido de freio e arrefecimento
                                    </li>
                                    <li className="flex items-center">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-700 rounded-full mr-2 sm:mr-3"></span>
                                        Bombas e mangueiras
                                    </li>
                                </ul>
                            </div>

                            <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                                <a
                                    href={`https://wa.me/${phone}?text=Olá! Gostaria de agendar um serviço de arrefecimento e freios para meu veículo`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full flex items-center justify-center gap-2 bg-red-700 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-md font-semibold text-sm hover:bg-red-800 transition-all duration-300"
                                >
                                    <FaWhatsapp className="text-base sm:text-lg" />
                                    Agendar Serviço
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="feedback"
                className="py-12 sm:py-16 bg-linear-to-b from-gray-50 to-white"
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8 sm:mb-10 lg:mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                            O Que Nossos Clientes Dizem
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base px-4">
                            Confiança e satisfação são nossos maiores valores.
                            Veja a opinião de quem já confiou seu veículo à FM
                            Auto Reparo.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {/* Feedback 1 */}
                        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                            <div className="flex items-center mb-3 sm:mb-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-r from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg mr-3 sm:mr-4">
                                    MS
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                                        Marcos Silva
                                    </h4>
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <span
                                                key={i}
                                                className="text-yellow-500 text-xs sm:text-sm"
                                            >
                                                ★
                                            </span>
                                        ))}
                                        <span className="text-gray-500 text-xs sm:text-sm ml-1 sm:ml-2">
                                            4.9
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-700 italic mb-3 sm:mb-4 text-sm">
                                "Levei meu carro para troca de óleo e saí
                                impressionado. Atendimento excelente, explicaram
                                tudo detalhadamente e o serviço foi rápido.
                                Recomendo!"
                            </p>
                            <div className="flex items-center text-xs sm:text-sm text-gray-500">
                                <span className="bg-red-50 text-red-700 px-2 py-1 rounded">
                                    Troca de Óleo
                                </span>
                            </div>
                        </div>

                        {/* Feedback 2 */}
                        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                            <div className="flex items-center mb-3 sm:mb-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-r from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg mr-3 sm:mr-4">
                                    AP
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                                        Ana Paula
                                    </h4>
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <span
                                                key={i}
                                                className="text-yellow-500 text-xs sm:text-sm"
                                            >
                                                ★
                                            </span>
                                        ))}
                                        <span className="text-gray-500 text-xs sm:text-sm ml-1 sm:ml-2">
                                            5.0
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-700 italic mb-3 sm:mb-4 text-sm">
                                "Serviço de suspensão impecável! Resolveram um
                                problema que outras oficinas não conseguiram
                                identificar. Muito profissionais e honestos."
                            </p>
                            <div className="flex items-center text-xs sm:text-sm text-gray-500">
                                <span className="bg-red-50 text-red-700 px-2 py-1 rounded">
                                    Suspensão
                                </span>
                            </div>
                        </div>

                        {/* Feedback 3 */}
                        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                            <div className="flex items-center mb-3 sm:mb-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-r from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg mr-3 sm:mr-4">
                                    RC
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                                        Roberto Costa
                                    </h4>
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <span
                                                key={i}
                                                className="text-yellow-500 text-xs sm:text-sm"
                                            >
                                                ★
                                            </span>
                                        ))}
                                        <span className="text-gray-500 text-xs sm:text-sm ml-1 sm:ml-2">
                                            4.8
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-700 italic mb-3 sm:mb-4 text-sm">
                                "Precisava urgentemente do sistema de freios e
                                foram super ágeis. Fiquei tranquilo sabendo que
                                usaram peças de qualidade com garantia."
                            </p>
                            <div className="flex items-center text-xs sm:text-sm text-gray-500">
                                <span className="bg-red-50 text-red-700 px-2 py-1 rounded">
                                    Freios
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="sobre"
                className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 px-4 sm:px-6 lg:px-8 xl:px-32 py-8 sm:py-12 lg:py-16 bg-linear-to-br from-gray-100 via-white to-red-50 shadow-md"
            >
                <img
                    src={img}
                    alt="FM Auto Reparo - Oficina Mecânica"
                    className="rounded-lg shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
                />

                <article className="max-w-lg w-full">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-center lg:text-left">
                        Nossa História
                    </h2>
                    <p className="text-gray-700 text-sm sm:text-base mb-4 sm:mb-6 text-center lg:text-left">
                        A FM Auto Reparo nasceu da paixão por mecânica
                        automotiva. Com uma ótima experiência, oferecemos
                        serviços especializados com qualidade, transparência e
                        compromisso com a satisfação dos nossos clientes.
                    </p>
                    <ul className="flex flex-col gap-3 sm:gap-4 list-none">
                        <li className="flex items-start gap-2 sm:gap-3">
                            <span className="text-xl sm:text-2xl">🔧</span>
                            <div>
                                <strong className="block font-semibold text-gray-800 text-sm sm:text-base">
                                    Honestidade e ética
                                </strong>
                                <span className="text-gray-600 text-xs sm:text-sm">
                                    Trabalhamos com total transparência em todos
                                    os serviços
                                </span>
                            </div>
                        </li>
                        <li className="flex items-start gap-2 sm:gap-3">
                            <span className="text-xl sm:text-2xl">⚙️</span>
                            <div>
                                <strong className="block font-semibold text-gray-800 text-sm sm:text-base">
                                    Qualidade garantida
                                </strong>
                                <span className="text-gray-600 text-xs sm:text-sm">
                                    Utilizamos apenas peças de qualidade
                                    comprovada
                                </span>
                            </div>
                        </li>
                        <li className="flex items-start gap-2 sm:gap-3">
                            <span className="text-xl sm:text-2xl">📋</span>
                            <div>
                                <strong className="block font-semibold text-gray-800 text-sm sm:text-base">
                                    Atendimento personalizado
                                </strong>
                                <span className="text-gray-600 text-xs sm:text-sm">
                                    Cada cliente recebe atenção especial e
                                    exclusiva
                                </span>
                            </div>
                        </li>
                        <li className="flex items-start gap-2 sm:gap-3">
                            <span className="text-xl sm:text-2xl">🛡️</span>
                            <div>
                                <strong className="block font-semibold text-gray-800 text-sm sm:text-base">
                                    Pontualidade nos serviços
                                </strong>
                                <span className="text-gray-600 text-xs sm:text-sm">
                                    Respeitamos prazos e entregamos no tempo
                                    combinado
                                </span>
                            </div>
                        </li>
                    </ul>
                </article>
            </section>

            <section
                id="cta"
                className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center bg-linear-to-br from-red-700 to-red-900 flex flex-col items-center shadow-lg"
            >
                <h2 className="text-2xl sm:text-3xl md:text-4xl text-white font-bold mb-2">
                    Precisa de Mecânica?
                </h2>
                <p className="text-white/80 text-sm sm:text-base mb-4 sm:mb-6 lg:mb-8 max-w-md">
                    Agende seu serviço agora mesmo e tenha seu veículo em
                    perfeito estado!
                </p>
                <a
                    href={`https://wa.me/${phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-fit flex items-center justify-center gap-2 bg-white px-4 sm:px-6 py-2.5 sm:py-3 lg:py-4 text-red-700 rounded-md font-semibold text-sm hover:bg-gray-200 transition-all duration-300 cursor-pointer shadow-md text-center"
                >
                    <FaWhatsapp className="text-lg sm:text-xl" /> Agendar pelo
                    WhatsApp
                </a>
            </section>

            <footer id="contato" className="bg-white border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-4 sm:mb-6 lg:mb-8">
                        <div>
                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4">
                                FM Auto Reparo
                            </h3>
                            <p className="text-gray-600 text-xs sm:text-sm lg:text-base">
                                Mecânica especializada com qualidade e garantia.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 lg:mb-4">
                                Horário de Funcionamento
                            </h4>
                            <div className="space-y-1 sm:space-y-2">
                                <div className="flex items-center gap-2 mb-1 sm:mb-2">
                                    <div
                                        className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                                            isOficinaOpen
                                                ? "bg-green-500 animate-pulse"
                                                : "bg-red-500"
                                        }`}
                                    ></div>
                                    <span
                                        className={`font-medium text-xs sm:text-sm lg:text-base ${
                                            isOficinaOpen
                                                ? "text-green-600"
                                                : "text-red-600"
                                        }`}
                                    >
                                        {isOficinaOpen
                                            ? "Aberto agora"
                                            : "Fechado"}
                                    </span>
                                </div>
                                <p className="text-gray-600 text-xs sm:text-sm lg:text-base">
                                    Segunda a Sexta das 8h às 18h
                                    <br />
                                    Sábado das 8h às 12h
                                </p>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 lg:mb-4">
                                Contato
                            </h4>
                            <div className="space-y-2 sm:space-y-3">
                                <a
                                    href={`tel:+${phone}`}
                                    className="text-gray-600 hover:text-gray-900 hover:underline transition-colors flex items-center gap-2 text-xs sm:text-sm lg:text-base"
                                >
                                    <FaPhone className="text-gray-600 shrink-0 text-xs sm:text-sm" />
                                    (11) 9999-9999
                                </a>
                                <a
                                    href="mailto:contato@fmautoreparo.com"
                                    className="text-gray-600 hover:text-gray-900 hover:underline transition-colors flex items-center gap-2 text-xs sm:text-sm lg:text-base"
                                >
                                    <FaEnvelope className="text-gray-600 shrink-0 text-xs sm:text-sm" />
                                    contato@fmautoreparo.com
                                </a>
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-600 hover:text-gray-900 hover:underline transition-colors flex items-center gap-2 text-xs sm:text-sm lg:text-base"
                                >
                                    <FaMapMarkerAlt className="text-gray-600 shrink-0 text-xs sm:text-sm" />
                                    Av. Automotiva, 456 - Centro, SP
                                </a>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 lg:mb-4">
                                Redes Sociais
                            </h4>
                            <ul className="flex gap-2 sm:gap-3 lg:gap-4">
                                <li>
                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-gray-900 rounded-md flex items-center justify-center hover:bg-gray-700 transition-colors"
                                        aria-label="Facebook"
                                    >
                                        <FaFacebook className="text-white text-xs sm:text-sm lg:text-base" />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-gray-900 rounded-md flex items-center justify-center hover:bg-gray-700 transition-colors"
                                        aria-label="Instagram"
                                    >
                                        <FaInstagram className="text-white text-xs sm:text-sm lg:text-base" />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`https://wa.me/${phone}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-gray-900 rounded-md flex items-center justify-center hover:bg-gray-700 transition-colors"
                                        aria-label="WhatsApp"
                                    >
                                        <FaWhatsapp className="text-white text-xs sm:text-sm lg:text-base" />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4 sm:pt-6 lg:pt-8 text-center">
                        <div className="copy">
                            <p className="text-gray-500 text-xs sm:text-sm lg:text-base">
                                © {new Date().getFullYear()} - FM Auto Reparo.
                                Todos os direitos reservados.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default App;
