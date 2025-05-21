import React, { useState, useEffect } from "react";
import { Sun, Moon, FolderTree, ChevronLeft, ChevronRight } from "lucide-react";
import AutoTreeDOM from "./components/AutoTreeDOM";
import CheatSheet from "./components/CheatSheet";
import { AdversarialCapabilities,primitives,GroupParametersTree, SecurityGoalsAndProperties, SecurityAssumptions, HardnessAssumptions, FormalSecurityModels, asymmetric, KeyExchange, signatures, SymmetricAlgorithms, MathematicalStructures, BlockCiphers, modes,StreamCiphers, AEAD, PaddingSchemes, Protocols, Libraries, EncodingFormats, DesignTrustModels, ProofModelsAndTechniques} from "./mindMaps";

// Sidebar component
function Sidebar({ maps, collapsed, toggle }) {
  return (
    <aside
      className={`h-screen sticky top-0 z-40 flex flex-col bg-surface/80 
                  dark:bg-gray-900/80 border-r border border-muted 
                  dark:border-gray-700 backdrop-blur-md shadow-soft
                  transition-all duration-300 ${collapsed ? "w-16" : "w-60"}`}
    >
      <button
        onClick={toggle}
        className="h-10 w-full flex items-center justify-center hover:bg-primary/10 dark:hover:bg-primary-dark/20 transition"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      <nav className="flex-1 overflow-y-auto px-2 space-y-2">
        {maps.map((m) => (
          <button
            key={m.name}
            onClick={() =>
              document.getElementById(m.name.replace(/\s+/g, "")).scrollIntoView({ behavior: "smooth" })
            }
            className="group w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium
                      text-node-text dark:text-white hover:bg-primary/10 dark:hover:bg-primary-dark/20
                      transition"
          >
            <FolderTree
              size={18}
              className="text-primary shrink-0 group-hover:scale-110 transition"
            />
            {!collapsed && m.name}
          </button>
        ))}
      </nav>
    </aside>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [cheatSheetNode, setCheatSheetNode] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const maps = [primitives,ProofModelsAndTechniques, AdversarialCapabilities,GroupParametersTree, SecurityGoalsAndProperties, asymmetric, KeyExchange, signatures, SecurityAssumptions, HardnessAssumptions, FormalSecurityModels, SymmetricAlgorithms, BlockCiphers, modes,StreamCiphers, AEAD,PaddingSchemes, Protocols, Libraries, MathematicalStructures];

  return (
    <div className="flex min-h-screen font-sans bg-surface text-node-text dark:bg-gray-900 dark:text-white">
      {/* Sidebar */}
      <Sidebar maps={maps} collapsed={sidebarCollapsed} toggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-50 w-full bg-surface/90 dark:bg-gray-800/80 backdrop-blur-sm border-b border border-muted dark:border-gray-700 shadow-soft">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <h1 className="text-4xl font-heading font-semibold tracking-tight">Cryptography in a Nutshell</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-muted dark:bg-gray-700 hover:bg-primary/20 dark:hover:bg-primary-dark/20 transition shadow-md"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-primary" />}
            </button>
          </div>
        </header>

  {cheatSheetNode && (
  <CheatSheet node={cheatSheetNode} onBack={() => setCheatSheetNode(null)} />
)}

{!cheatSheetNode && (
<main className="py-14 sm:py-5 px-10 sm:px-1 lg:px-6 max-w-7xl mx-auto space-y-25 sm:space-y-10">
  {/* Intro */}
  <section className="mb-10">
    <h2 className="text-3xl font-bold mb-2">Introduction</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
Cryptography comprises a layered system of concepts, constructions, and standards. Its design involves components from multiple disciplines, including algebra, complexity theory, information theory, and protocol engineering. These components are not interchangeable; rather, they serve distinct purposes in a secure system. Understanding how these parts relate—what they assume, what they provide, and what depends on them—is essential to applying cryptography correctly.
The structure presented here organizes cryptographic mechanisms into conceptual layers. Each layer addresses a different stage in the transformation from abstract security goals to concrete, usable tools.    </p>
  </section>

  {/* Foundations and Primitives */}
  <section id="primitives" className="mb-12">
    <h2 className="text-2xl font-bold mb-2">Foundations and Primitives</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
Modern cryptography is composed of interconnected conceptual components, each contributing to the design, analysis, and implementation of secure systems. Mathematical structures provide the language and context for primitives, which in turn are analyzed through formal models and justified by underlying hardness assumptions. Parameters instantiate these ideas concretely, enabling practical deployment.
    </p>

       <AutoTreeDOM raw={MathematicalStructures} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

At the heart of cryptographic design lie mathematical structures such as finite fields, elliptic curves, lattices, and algebraic groups. These abstractions offer the algebraic environments in which cryptographic operations are defined and analyzed. Their selection dictates security properties and implementation feasibility.
  </p>
    
    <AutoTreeDOM raw={primitives} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />

    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

     Cryptographic primitives are core mathematical objects or constructions that realize basic security functionalities. Though simple in form, their design and composition require careful alignment with both underlying mathematical domains and anticipated threat models.
        </p>
      
      <AutoTreeDOM raw={FormalSecurityModels} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
      <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
 To rigorously assess cryptographic constructions, formal models specify attacker capabilities and define security guarantees, such as indistinguishability or unforgeability. These models serve as a bridge between abstract goals and provable properties, enabling the formal validation of primitives and protocols.
    </p>
   <AutoTreeDOM raw={HardnessAssumptions} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  Security proofs often reduce cryptographic security to well-studied computational problems believed to be intractable. These hardness assumptions—ranging from integer factorization to lattice problems—form the conjectural foundation upon which modern cryptographic confidence rests.
  
   <AutoTreeDOM raw={GroupParametersTree} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
Cryptographic constructs must eventually be grounded in specific numeric parameters: curve selections, field sizes, group structures. These parameter sets are chosen to meet security thresholds while enabling efficient, standardized deployment across software and hardware systems.
  {/* <AutoTreeDOM raw={SecurityAssumptions} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />*/}
  </section>

  <hr className="my-8 border-t border-black-300" />
  <section id="primitives" className="mb-12">
    <h2 className="text-2xl font-bold mb-2">Assumption Modelling</h2>

   <AutoTreeDOM raw={DesignTrustModels} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
   <AutoTreeDOM raw={SecurityGoalsAndProperties} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
   <AutoTreeDOM raw={AdversarialCapabilities} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
   <AutoTreeDOM raw={ProofModelsAndTechniques} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />

  {/* <AutoTreeDOM raw={SecurityAssumptions} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />*/}
  </section>




{/* Modes & Support Mechanisms */}
  <section id="modesnschemes" className="mb-12">
    <h2 className="text-2xl font-bold mb-2">Modes and Support Mechanisms</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
      Symmetric key for encryption and decryption. Examples include block ciphers and stream ciphers.
    </p>
    <AutoTreeDOM raw={modes} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={PaddingSchemes} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={AEAD} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={EncodingFormats} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
//key wrapping
// Random Number Generators (DRBGs)
// MACs / Auth Codes
// Key Derivation Functions (KDFs)
  </section>



  <hr className="my-8 border-t border-black-300" />


  {/* Cryptographic Algorithms */}
  <section id="asymmetric" className="mb-12">
    <h2 className="text-2xl font-bold mb-4">Cryptographic Algorithms </h2>
    <AutoTreeDOM raw={asymmetric} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
      <AutoTreeDOM raw={KeyExchange} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={signatures} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={SymmetricAlgorithms} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={BlockCiphers} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={StreamCiphers} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />

  </section>

   <hr className="my-8 border-t border-black-300" />


  {/* Protocols */}
  <section id="protocols" className="mb-12">
    <h2 className="text-2xl font-bold mb-4">Protocols</h2>
    <AutoTreeDOM raw={Protocols} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  </section>
  <hr className="my-8 border-t border-black-300" />

  {/* Libraries */}
  <section id="libraries" className="mb-12">
    <h2 className="text-2xl font-bold mb-4">Libraries</h2>
    <AutoTreeDOM raw={Libraries} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  </section>
</main>
)}
      </div>
    </div>
  );
}


export default App;
