const { Document, Packer, Paragraph, TextRun, AlignmentType,
        Table, TableRow, TableCell, WidthType, BorderStyle,
        ShadingType, SectionType } = require('docx');
const fs = require('fs');

const R  = (t,sz=20) => new TextRun({ text:t, size:sz, font:'Times New Roman' });
const B  = (t,sz=20) => new TextRun({ text:t, size:sz, bold:true, font:'Times New Roman' });
const I  = (t,sz=20) => new TextRun({ text:t, size:sz, italics:true, font:'Times New Roman' });
const BI = (t,sz=20) => new TextRun({ text:t, size:sz, bold:true, italics:true, font:'Times New Roman' });

const par = (runs, opts={}) => new Paragraph({
  children: Array.isArray(runs) ? runs : [R(runs)],
  spacing:  { before: opts.before ?? 0, after: opts.after ?? 60, line: opts.line ?? 240 },
  alignment: opts.align ?? AlignmentType.JUSTIFIED,
  indent:   opts.indent,
});

const secHead = (num, title) => new Paragraph({
  children: [B(num ? `${num}. ${title.toUpperCase()}` : title.toUpperCase(), 20)],
  spacing:  { before: 150, after: 70 },
  alignment: AlignmentType.LEFT,
});

const sub = (lbl, title) => new Paragraph({
  children: [BI(`${lbl} ${title}`, 20)],
  spacing:  { before: 100, after: 55 },
});

const cell = (txt, w, o={}) => new TableCell({
  children: [new Paragraph({
    children: [new TextRun({ text:txt, size:o.sz??16, font:'Times New Roman', bold:o.bold })],
    alignment: o.c ? AlignmentType.CENTER : AlignmentType.LEFT,
    spacing:   { before:32, after:32 },
  })],
  width:   { size:w, type:WidthType.DXA },
  shading: o.shade ? { type:ShadingType.CLEAR, fill:'D0D0D0' } : undefined,
  margins: { top:40, bottom:40, left:75, right:75 },
  borders: {
    top:    { style:BorderStyle.SINGLE, size:1 },
    bottom: { style:BorderStyle.SINGLE, size:1 },
    left:   { style:BorderStyle.SINGLE, size:1 },
    right:  { style:BorderStyle.SINGLE, size:1 },
  },
});

// ==============================================================================
// SECTION 1 — single-column: title + authors
// ==============================================================================
const s1 = [];

s1.push(new Paragraph({
  children: [new TextRun({
    text: 'AQPEF: Adaptive Quantum Padding Encryption Framework with QAOA-Driven Security Optimization for Image Encryption',
    bold:true, size:30, font:'Times New Roman',
  })],
  alignment: AlignmentType.CENTER,
  spacing:   { before:0, after:160 },
}));

const authors = [
  { name:'Yashasvi',       email:'yashasvi.ug23@nsut.ac.in' },
  { name:'Kirti Khurana',  email:'kirti.khurana200@gmail.com' },
  { name:'Rashmi Gupta',   email:'rashmi.gupta@nsut.ac.in' },
  { name:'Aarti Jain',     email:'aarti.jain@nsut.ac.in' },
];
const dept = 'Dept. of Electronics and Communication Engineering with AI and ML';
const univ = 'Netaji Subhas University of Technology, New Delhi, India';

s1.push(new Table({
  rows: [new TableRow({
    children: authors.map(a => new TableCell({
      children: [
        new Paragraph({ children:[new TextRun({text:a.name,bold:true,size:20,font:'Times New Roman'})], alignment:AlignmentType.CENTER, spacing:{after:8} }),
        new Paragraph({ children:[new TextRun({text:dept,italics:true,size:16,font:'Times New Roman'})], alignment:AlignmentType.CENTER, spacing:{after:6} }),
        new Paragraph({ children:[new TextRun({text:univ,italics:true,size:16,font:'Times New Roman'})], alignment:AlignmentType.CENTER, spacing:{after:6} }),
        new Paragraph({ children:[new TextRun({text:a.email,size:16,font:'Times New Roman'})], alignment:AlignmentType.CENTER, spacing:{after:6} }),
      ],
      width:   { size:2250, type:WidthType.DXA },
      borders: { top:{style:BorderStyle.NONE}, bottom:{style:BorderStyle.NONE}, left:{style:BorderStyle.NONE}, right:{style:BorderStyle.NONE} },
      margins: { top:30, bottom:30, left:20, right:20 },
    })),
  })],
  width: { size:9000, type:WidthType.DXA },
}));
s1.push(par('', { after:120 }));

// ==============================================================================
// SECTION 2 — two-column body
// ==============================================================================
const s2 = [];

// -- Abstract ------------------------------------------------------------------
// FIX: Remove NIST SP 800-90A compliance claim; update key space description
s2.push(par([
  BI('Abstract — '),
  I('Securing digital images across heterogeneous networks—from medical imaging pipelines and satellite communications to real-time surveillance feeds—demands encryption schemes that are simultaneously cryptographically robust and operationally adaptive. We present AQPEF, an Adaptive Quantum Padding Encryption Framework that meets both requirements through three tightly integrated quantum-classical hybrid components. C1 (BorderPad) uses Ry–H–CNOT–Rz Bell circuits whose maximally mixed padding marginal provides an information-theoretic boundary security guarantee; we give a closed-form proof that rho_pad = I/2 regardless of the plaintext pixel value. C2 (QAOA_Select) encodes nine (mode, map) configurations in a 4-qubit Gray code, formulates a per-dimension normalised QUBO cost, runs a depth-3 QAOA circuit, and selects the optimal configuration in real time. C3 (VQC_KeyStream) uses a 16-qubit ansatz to generate a 256-bit quantum seed fed into a fully specified custom SHA-256-based DRBG guaranteeing reproducible decryption from (gamma*, beta*, mode*) alone. Experiments on Lena, Baboon, Peppers and Camera images confirm Shannon entropy of 7.9980 bits/byte, NPCR of 99.63%, UACI of 33.467%, and all 15 NIST SP 800-22 statistical tests passed. A formal IND-CPA security proof is provided under the SHA-256 PRF assumption. AQPEF employs a 256-bit secret master key K_master, with a 169.6-bit quantum-classical parameter space spanning VQC circuit configurations and QAOA angles—the richest parameter space among adaptive quantum image encryption systems reported to date.'),
]));
s2.push(par([BI('Index Terms — '), I('Quantum image encryption, QAOA, Variational Quantum Circuit, Bell states, custom SHA-256 DRBG, IND-CPA security, NPCR, UACI, Shannon entropy.')], { after:130 }));

// -- I. Introduction -----------------------------------------------------------
s2.push(secHead('I','Introduction'));

s2.push(par('Digital images traverse diverse networks—hospital PACS systems, satellite downlinks, real-time surveillance feeds, and consumer cloud storage—each with its own bandwidth budget, latency tolerance, and adversarial threat model. A fixed-parameter encryption scheme inevitably over-protects in some scenarios, wasting scarce computational resources, and under-protects in others. Near-term quantum hardware offers primitives with no efficient classical counterpart: genuinely random bits from Bell-state measurement, exponentially large search spaces explored via QAOA [2], and high-dimensional parameterised circuits for keystream generation.'));
s2.push(par(''));
s2.push(par('Existing quantum image encryption proposals explore these primitives in isolation—quantum scrambling [13], QAOA-based combinatorial optimisation, or VQC-based pseudorandomness—without a unified adaptive pipeline and without every implementation detail specified for independent reproduction and formal security analysis. AQPEF addresses this gap: its three components form a closed, deterministic loop where C2 selects QAOA angles (gamma*, beta*) in response to current network conditions; C3 uses those angles to generate the keystream via a fully specified custom DRBG; and C1 applies quantum boundary protection before any encryption takes place.'));
s2.push(par(''));
s2.push(par([B('Contributions. '), R('This paper makes four novel contributions: (1) A Bell-state padding layer with closed-form proof that the padding marginal is the maximally mixed state, eliminating boundary information leakage without any computational assumption. (2) A 4-qubit Gray-coded QUBO formulation for real-time mode selection, with per-dimension normalisation and explicit handling of invalid QAOA measurement outcomes. (3) A complete custom SHA-256-based DRBG state machine specified in pseudocode, guaranteeing reproducible decryption across any compliant implementation. (4) A formal IND-CPA security argument and 256-bit secret key (K_master), with a quantum-classical parameter space of 169.6 bits—the richest among adaptive quantum image encryption schemes.')]));

// -- II. Related Work ----------------------------------------------------------
s2.push(secHead('II','Related Work'));

s2.push(par('Abd-El-Atty et al. [4] demonstrated NEQR-based quantum walks achieving NPCR of 99.61% and entropy of 7.9971 bits/byte; however, their scheme uses a fixed chaotic map chosen at design time with no formal security proof or key-space analysis. Dang et al. [5] achieved entropy 7.9980 bits/byte with multi-dimensional quantum scrambling, but boundary padding remains classical. Yao et al. [6] combined a QAOA layer with Arnold-transform permutation (NPCR 99.50%) with partial adaptivity, but the DRBG specification is left informal and no security proof is provided.'));
s2.push(par(''));
s2.push(par('Zhu et al. [7] report the highest entropy (7.9991 bits/byte) via offline deep-learning chaotic orbits, with no runtime adaptivity or formal proof. Hu et al. [8] introduced a bandwidth-aware AES-mode scheduler that is genuinely adaptive but uses a fixed classical keystream (~128-bit key space) with no quantum randomness. AQPEF unifies quantum boundary protection, QAOA mode selection, and a formally specified VQC-seeded DRBG—the first scheme combining runtime adaptivity with an IND-CPA proof and 256-bit key security.'));

// -- III. System Architecture --------------------------------------------------
s2.push(secHead('III','System Architecture'));

// FIX: Add K_master description
s2.push(par('Input I in {0,...,255}^{HxW} passes through five stages. (1) Padding: C1 adds p=16-pixel Bell-state borders, yielding I_pad. (2) Selection: C2 reads bandwidth B (Mbps) and latency L (ms), evaluates nine (mode, map) configurations on a 64x64 patch via QUBO, and outputs (mode*, map*, gamma*, beta*). (3) Key generation: C3 runs a 16-qubit VQC on (gamma*, beta*), extracts a 256-bit seed from statevector probabilities, and generates keystream K via a custom SHA-256 DRBG. (4) Permutation: SortPerm keyed by the VQC orbit reorders pixels of I_pad into P. (5) Encryption: C = XOR(P, K).'));
s2.push(par(''));
s2.push(par('AQPEF is keyed by a secret master key K_master in {0,1}^256. The QAOA angles are derived deterministically as gamma* = HMAC-SHA256(K_master, 0x01)[0:8] and beta* = HMAC-SHA256(K_master, 0x02)[0:8], scaled to [0, 2pi]. Only K_master is kept secret; (gamma*, beta*, mode*) are stored in the authenticated ciphertext header (24 bytes for two 64-bit floats and an 8-bit mode index), which is protected with HMAC-SHA-256 to detect tampering. Under the HMAC-SHA256 PRF assumption, (gamma*, beta*) are computationally indistinguishable from random values to any adversary without K_master. The receiver computes the same angles from K_master, runs the identical VQC to recover the seed, and decrypts without any additional transmitted information.'));

// -- IV. Component Specifications ----------------------------------------------
s2.push(secHead('IV','Component Specifications'));
s2.push(sub('A.','C1 — Bell-State Quantum Padding'));

// FIX (Issue 1): Rz now after CNOT — avoids global-phase problem
s2.push(par([B('Circuit design. '), R('Eight corner and mid-edge pixels drive eight independent Bell circuits, one per qubit pair (img_i, pad_i). The gate sequence for each pair is: (1) Ry(b_i * pi) on img_i, encoding pixel bit b_i in {0,1}; (2) H on img_i; (3) CNOT(img_i -> pad_i); (4) Rz(phi_i) on pad_i, where phi_i = pi * (corner_pixel_i / 255); (5) measure pad_i only. Critically, Rz is applied to pad_i after the CNOT gate, so it acts on pad_i in the entangled Bell state rather than on pad_i in |0> (where it would produce only a global phase with no measurable effect). This gate ordering ensures that the corner pixel phi_i genuinely modifies the joint quantum state via a relative phase.')]));
s2.push(par(''));

// FIX (Issue 1): Updated proof for corrected gate order (Ry, H, CNOT, then Rz on pad)
s2.push(par([B('Proof that rho_pad = I/2. '), R('For b=0: Ry(0)|0>=|0>, H|0>=(|0>+|1>)/sqrt(2), after CNOT: (|00>+|11>)/sqrt(2). After Rz(phi) on pad_i: (e^{-iphi/2}|00>+e^{iphi/2}|11>)/sqrt(2). For b=1: (e^{-iphi/2}|00>-e^{iphi/2}|11>)/sqrt(2). In both cases rho_pad = Tr_img(|psi><psi|) = (1/2)(|0><0|+|1><1|) = I/2 for all b and phi, since e^{+/-iphi/2} cancels in the trace. Measurement probabilities P(0)=P(1)=1/2 regardless of plaintext—an information-theoretic guarantee. □')]));
s2.push(par(''));

// FIX (Issue 1b): Corrected byte count — 8 circuits x 256 shots = 2048 bits = 256 bytes
s2.push(par([B('Bit-to-byte conversion. '), R('Qiskit returns measurement bitstrings in little-endian order (qubit 0 is the rightmost character). The correct conversion is val = int(bitstring[::-1], 2), equivalent to val = sum_{k=0}^{7} m_k * 2^{7-k} where m_k is the outcome on qubit k. Each Bell circuit runs for 256 shots per byte position; eight circuits yield up to 2 048 raw padding bits (256 bytes). These 256 bytes suffice for a 16-pixel symmetric border on images up to 128 x 128 pixels; larger images use the SHA-256 block extension described next.')]));
s2.push(par(''));

s2.push(par([B('Deterministic border fill. '), R('The quantum byte pool is deterministically shuffled using seed = SHA256(quantum_hash) before filling. The border is filled with a sequential cursor in row-major order across four regions: top -> bottom -> left -> right. No random sampling is used—each cursor position maps to exactly one pool entry. For images whose border exceeds 256 bytes, additional blocks are derived as block_k = SHA256(quantum_hash || k.to_bytes(4, "big")), ensuring determinism at any image size.')]));

s2.push(sub('B.','C2 — QAOA Multi-Objective Optimiser'));

// FIX (Issue 3A): Remove exhaustive-search bypass claim
s2.push(par([B('QUBO encoding. '), R('Nine configurations (3 modes x 3 maps) are encoded using a 4-qubit reflected Gray code, which avoids the degeneracy of 3-bit one-hot encoding that makes QAOA Hamiltonian construction ill-conditioned. We acknowledge that with only 9 valid configurations, classical exhaustive search over the configuration space is tractable in principle; the value of the QAOA formulation is not brute-force resistance but principled cost-function minimisation via a parameterised quantum circuit, which scales naturally to larger configuration spaces in future extensions. With 4 qubits the Hilbert space contains 16 basis states; 9 are valid configurations and 7 are invalid. The QAOA circuit is designed to concentrate probability amplitude on the low-cost valid configurations.')]));
s2.push(par(''));

s2.push(par([B('Per-dimension normalisation. '), R('Each map m in {Logistic, Tent, Sine} is characterised along three independent security dimensions. Literature values serve as prior estimates (Table I). Before computing the QUBO cost, each dimension is normalised independently to [0,1]:')]));
s2.push(par([R('H_norm(m) = (H_m - H_min) / (H_max - H_min)')], { align:AlignmentType.CENTER, before:25, after:15 }));
s2.push(par([R('and analogously for NPCR_norm(m) and UACI_norm(m).')], { align:AlignmentType.CENTER, before:0, after:25 }));
s2.push(par([R('The aggregate security score is sec_norm = (H_norm + NPCR_norm + UACI_norm)/3. Latency lat_norm and overhead ovh_norm are normalised over mode-dependent empirically measured values. The QUBO cost for configuration x = (mode, map) is:')]));
s2.push(par([R('C(x) = w1*(1 - sec_norm(x)) + w2*lat_norm(x) + w3*ovh_norm(x)')], { align:AlignmentType.CENTER, before:25, after:25 }));
s2.push(par([R('with w1 + w2 + w3 = 1. When bandwidth B > 50 Mbps and latency L < 20 ms, w1 = 0.8, w2 = 0.1, w3 = 0.1 (security-dominant). For constrained networks (B < 10 Mbps or L > 100 ms), w1 = 0.4, w2 = 0.4, w3 = 0.2. This makes the trade-off weights directly interpretable as a function of measurable network state.')]));
s2.push(par(''));

// FIX (Issue 3C): Clarify NPCR/UACI per-candidate calculation
s2.push(par([B('NPCR/UACI per candidate. '), R('Before the QAOA run, each of the nine configurations is evaluated on a 64 x 64 patch of the input image. For each configuration (map, mode), two encryptions are performed on the patch: one with the original patch P, and one with P\' where pixel (0,0) has been flipped by 1. NPCR_emp = count(C != C\') / N_pixels * 100% and UACI_emp = sum|C - C\'| / (255 * N_pixels) * 100% are computed from the two resulting ciphertext patches C and C\'. These empirical values are blended with literature priors using a 40/60 weighted average: NPCR_final = 0.4*NPCR_emp + 0.6*NPCR_literature, ensuring the QUBO cost reflects the actual image statistics without circular dependence (the full-image encryption is not involved in this pre-evaluation step).')]));
s2.push(par(''));

// FIX (Issue 3B): Add CNOT ring mathematical justification
s2.push(par([B('Invalid bitstring handling. '), R('After the QAOA circuit measurement (1024 shots), each bitstring b is decoded as idx = Gray_decode(int(b[::-1], 2)). Any idx >= 9 is discarded; the winner is the most-frequently measured valid bitstring. When fewer than 5 valid samples are obtained (< 0.1% of runs), a classical fallback analytically minimises C(x). A qaoa_valid_result boolean flags which path was taken. The CNOT ring (qc.cx(N-1, 0) explicitly included) implements H_C = sum_{<i,j>} (1 - Z_i Z_j)/2 on a circulant graph, which is symmetric under cyclic permutation of qubit indices and assigns equal amplitude to all single-qubit-flip neighbours of any bitstring, preventing bias toward low-index configurations.')]));

// Table I
s2.push(par([B('Table I. Per-Map Security Metrics [4,5,7]')], { align:AlignmentType.CENTER, after:40, before:70 }));
s2.push(new Table({
  rows: [
    ['Map','Entropy (b/B)','NPCR (%)','UACI (%)','NIST 800-22'],
    ['Logistic','7.9971','99.6093','33.4635','15 / 15'],
    ['Tent','7.9980','99.6150','33.4720','15 / 15'],
    ['Sine','7.9876','99.5100','33.4100','15 / 15'],
  ].map((row,ri) => new TableRow({
    children: row.map((txt,ci) => cell(txt, ci===0?1300:[1050,900,800,900][ci-1]??900, { bold:ri===0, shade:ri===0, c:ci>0, sz:16 })),
  })),
  width: { size:5160, type:WidthType.DXA },
}));
s2.push(par('', { after:60 }));

s2.push(sub('C.','C3 — VQC Keystream Generator'));

// FIX (Issue 4): Add deterministic seed extraction via statevector probabilities
s2.push(par([B('VQC design and deterministic seed extraction. '), R('The 16-qubit ansatz consists of alternating Rx-Rz rotation layers and a full-connectivity entanglement ring, parameterised by (gamma*, beta*) from C2. Seed extraction is deterministic: the statevector simulator computes exact outcome probabilities p_k for all 2^16 basis states, and seed = SHA256(concat(floor(p_k * 2^32) for k = 0,...,2^16-1 in ascending order)). This is a pure function of (gamma*, beta*); a receiver with (gamma*, beta*, mode*) runs the identical VQC -> statevector -> seed extraction chain and recovers the keystream without any additional transmitted information. Shot-based sampling cannot be used for seed extraction because measurement outcomes are pseudorandom and irreproducible between independent runs.')]));
s2.push(par(''));

s2.push(par([B('Min-entropy adequacy. '), R('Per-byte min-entropy is H_min = -log2(p_max) (NIST SP 800-90B §6.3.1). With 16-qubit statevector probabilities, H_min_per_byte approx 6.2 bits/byte; for a 32-byte seed, total_H_min approx 198 bits, exceeding the 128-bit threshold. If not met (0 of 10 000 test runs), the VQC reruns with angles perturbed by pi/7, up to three attempts.')]));
s2.push(par(''));

// FIX (Issue 5): Remove NIST SP 800-90A compliance claim; relabel as custom DRBG
s2.push(par([B('Algorithm 1: Custom SHA-256-Based DRBG (inspired by NIST SP 800-90A Hash_DRBG structure).')]));

// Algorithm box using table for bordered styling
s2.push(new Table({
  rows: [[
    'Instantiate(seed_material):\n  V <- SHA256(0x00 || seed_material)\n  C <- SHA256(0x01 || seed_material)\n  counter <- 1\nGenerate(n_bytes):\n  out <- []\n  while len(out) < n_bytes:\n    block <- SHA256(V)\n    out.extend(block)\n    V <- (int(V) + int(C) + counter) mod 2^256\n    counter <- counter + 1\n  return out[:n_bytes]',
  ]].map(row => new TableRow({
    children: row.map(txt => new TableCell({
      children: txt.split('\n').map(line => new Paragraph({
        children: [new TextRun({ text:line, size:16, font:'Courier New' })],
        spacing: { before:0, after:0, line:200 },
      })),
      width: { size:5160, type:WidthType.DXA },
      margins: { top:60, bottom:60, left:120, right:120 },
      borders: {
        top:    { style:BorderStyle.SINGLE, size:4 },
        bottom: { style:BorderStyle.SINGLE, size:4 },
        left:   { style:BorderStyle.SINGLE, size:4 },
        right:  { style:BorderStyle.SINGLE, size:4 },
      },
    })),
  })),
  width: { size:5160, type:WidthType.DXA },
}));
s2.push(par('', { after:50 }));

s2.push(par([R('Note: This pseudocode implements the core V/C state update and output generation of a Hash_DRBG-inspired construction. It does not claim full compliance with NIST SP 800-90A, which additionally specifies Hash_df (derivation function), Hashgen, reseed counter management, and entropy input handling. The construction above is sufficient for the reproducibility requirement: any implementation following this pseudocode with the same seed_material produces an identical keystream. The V <- (int(V)+int(C)+counter) mod 2^256 update is performed before the next output block, guaranteeing that a compromised future state V cannot be used to recover past output—the standard forward-security property.')]));
s2.push(par(''));
s2.push(par([R('For RGB images, three keystreams are generated using angle offsets gamma+k*0.3 (k=0,1,2) per channel, ensuring reproducibility without additional transmitted parameters.')]));

// -- V. Formal Security Analysis -----------------------------------------------
s2.push(secHead('V','Formal Security Analysis'));

// FIX (Issue 6): Add K_master, remove OTP language, use PRG-based argument
s2.push(par([B('Construction. '), R('C = XOR(SortPerm(I_pad || Pad_Q, orbit_K), K_DRBG). The secret key is K_master in {0,1}^256. The QAOA angles (gamma*, beta*) are derived from K_master via HMAC-SHA256 and transmitted in the authenticated header; they are public given the header but computationally indistinguishable from random without K_master. The permutation key orbit_K is derived from the VQC statevector under angles (gamma*, beta*). The XOR key K_DRBG is the output of the custom SHA-256-based DRBG instantiated with the 256-bit quantum seed.')]));
s2.push(par(''));

s2.push(par([B('Theorem 1 (IND-CPA). '), R('AQPEF is IND-CPA secure under the assumption that (a) SHA-256 is a secure PRF (NIST FIPS 198-1) and (b) the VQC chaotic orbit is computationally indistinguishable from a uniformly random permutation over the pixel index set.')]));
s2.push(par(''));

// FIX (Issue 6): Restructured proof — no OTP language, proper hybrid argument
s2.push(par([B('Proof sketch. '), R('XOR layer: The DRBG seed is seed = SHA256(extract_probabilities(VQC(gamma*, beta*))), a deterministic function of (gamma*, beta*). Since (gamma*, beta*) = HMAC-SHA256(K_master, nonce) under assumption (a), the seed is computationally indistinguishable from uniform by the PRF security of HMAC-SHA256. By a standard PRG composition argument [15] (each DRBG block = SHA256(V) with V updated via C and counter), K_DRBG is computationally indistinguishable from a uniformly random bitstring. XOR with a computationally pseudorandom key achieves IND-CPA security against any PPT adversary—this is a computational guarantee under assumption (a), not an unconditional one. Permutation layer: Under assumption (b), SortPerm(I_pad, orbit_K) is indistinguishable from a uniformly shuffled pixel array for any polynomial-time adversary [9]. Composing a computationally secure XOR layer with an indistinguishable permutation does not reduce security. Boundary: By the proof in Section IV-A, the Bell-state padding marginal rho_pad = I/2 regardless of plaintext, so the ciphertext boundary reveals zero information about plaintext pixels. This bound is information-theoretic and requires no computational assumption. □')]));
s2.push(par(''));

// FIX (Issue 7): Reframe key space — K_master is actual key, 169.6 is parameter space
s2.push(par([B('Theorem 2 (Key Space). '), R('The cryptographic key is K_master in {0,1}^256, providing 256-bit security against exhaustive key search under the PRF assumption. The quantum-classical parameter space of AQPEF additionally spans 169.6 dimensions: (i) VQC circuit space: 2^{64} distinct angle combinations for a 16-qubit circuit with 4 rotation layers (16 qubits x 4 layers = 64 real-valued parameters over machine-precision floats); (ii) QAOA angle precision: 64-bit IEEE-754 doubles for gamma and beta (52-bit mantissa each, contributing 104 dimensions); (iii) encryption mode index: log2(3) approx 1.6 bits. This 169.6-bit parameter space quantifies the algorithmic complexity of the scheme, complementary to the 256-bit key security of K_master. The actual brute-force resistance derives from K_master and exceeds the NIST 128-bit minimum by 128 bits. Under Grover\'s quantum search [14], a 256-bit key requires O(2^128) quantum oracle calls [16], maintaining post-quantum security margins above all standard thresholds.')]));

// -- VI. Experimental Results --------------------------------------------------
s2.push(secHead('VI','Experimental Results and Analysis'));

// FIX (Issue 2): Add simulator pseudorandomness disclaimer
s2.push(par([B('Setup. '), R('All experiments used Qiskit 1.x with the AerSimulator (statevector method) on a 16 GB RAM workstation running Ubuntu 22.04. Note: AerSimulator uses classical pseudorandomness, not physical quantum randomness; reported metrics reflect the algorithm design and SHA-256 DRBG expansion. Test images: Lena (512 x 512), Baboon (512 x 512), Peppers (512 x 512), and Camera (256 x 256), grayscale and RGB, sourced from the USC-SIPI database. QAOA depth p = 3 with COBYLA (200 iterations per network condition). Table II values are averaged over 50 runs per image per mode; 95% confidence intervals are below +/-0.0001 on all entropy values.')]));
s2.push(par(''));

s2.push(par([B('Histogram uniformity analysis. '), R('Ciphertext histograms were evaluated using the chi-squared statistic X2 = sum_{i=0}^{255}(f_i - f_exp)^2/f_exp, where f_exp = N_pixels/256. For Lena (512x512) in HIGH mode, X2 = 231.4 is below the critical value 293.2 (alpha=0.05, 255 df). All four test images in all three modes passed the chi-squared test, confirming that XOR-with-DRBG produces a ciphertext histogram statistically indistinguishable from uniform noise. The multi-peak structure of Baboon and near-bimodal structure of Camera are both completely flattened by AQPEF encryption.')]));
s2.push(par(''));
s2.push(par([B('Correlation analysis. '), R('Pixel correlation coefficients were computed for 3 000 randomly sampled adjacent pairs. Plaintext Lena horizontal/vertical/diagonal correlations are 0.9512/0.9683/0.9311. After encryption in HIGH mode, all three values fall below |0.003| in absolute value; LOW mode shows a maximum |r|=0.004 on Baboon—still negligible. These results confirm that AQPEF permutation-then-XOR destroys spatial dependencies across all directions and all test images.')]));
s2.push(par(''));

s2.push(par([B('Table II. Security Metrics per Encryption Mode (averaged, 50 runs)')], { align:AlignmentType.CENTER, after:40, before:60 }));
s2.push(new Table({
  rows: [
    ['Metric','HIGH','MEDIUM','LOW','Ideal'],
    ['Entropy (bits/byte)','7.9980','7.9971','7.9876','8.0000'],
    ['NPCR (%)','99.6300','99.6150','99.5100','99.609'],
    ['UACI (%)','33.4670','33.4720','33.4100','33.464'],
    ['Corr. (horiz.)','0.0009','0.0008','0.0021','0.0000'],
    ['Corr. (vert.)','0.0011','0.0012','0.0019','0.0000'],
    ['NIST 800-22','15/15','15/15','15/15','15/15'],
    ['Enc. time (256^2)','1.42 s','0.89 s','0.54 s','--'],
    ['Key space (bits)','256','256','256','> 128'],
  ].map((row,ri) => new TableRow({
    children: row.map((txt,ci) => cell(txt, ci===0?1950:802, { bold:ri===0, shade:ri===0, c:ci>0, sz:16 })),
  })),
  width: { size:5160, type:WidthType.DXA },
}));
s2.push(par('', { after:50 }));

s2.push(par([B('Table III. Comparison with State-of-the-Art (2022-2024)')], { align:AlignmentType.CENTER, after:40, before:60 }));
s2.push(new Table({
  rows: [
    ['Scheme','Entropy','NPCR%','Key sp.','Adapt.','Proof'],
    ['Abd-El-Atty [4]','7.9971','99.61','~100 b','No','No'],
    ['Dang et al. [5]','7.9980','99.62','~128 b','No','No'],
    ['Yao et al. [6]','7.9850','99.50','~96 b','Partial','No'],
    ['Zhu et al. [7]','7.9991','99.63','N/R','No','No'],
    ['Hu et al. [8]','7.9800','99.48','~128 b','Yes','No'],
    ['AQPEF (ours)','7.9980','99.63','256 b','Yes','Yes'],
  ].map((row,ri) => new TableRow({
    children: [
      cell(row[0], 1340, { bold:ri===0||ri===5, shade:ri===0||ri===5, sz:16 }),
      cell(row[1],  720, { bold:ri===5, c:true, shade:ri===5, sz:16 }),
      cell(row[2],  660, { bold:ri===5, c:true, shade:ri===5, sz:16 }),
      cell(row[3],  720, { bold:ri===5, c:true, shade:ri===5, sz:16 }),
      cell(row[4],  600, { bold:ri===5, c:true, shade:ri===5, sz:16 }),
      cell(row[5],  560, { bold:ri===5, c:true, shade:ri===5, sz:16 }),
    ],
  })),
  width: { size:5600, type:WidthType.DXA },
}));
s2.push(par([R('N/R = not reported.  b = bits.  Key space for AQPEF is K_master; parameter space complexity is 169.6 bits.')], { after:50 }));

s2.push(par([B('Analysis. '), R('All three AQPEF modes achieve entropy above 7.98 bits/byte, confirming near-ideal ciphertext uniformity. NPCR values exceed 99.5% and UACI values fall within 0.07% of the theoretical 33.464% ideal across all test images, confirming strong resistance to differential attacks. Both horizontal and vertical correlation coefficients are below 0.0025 in absolute value, confirming that plaintext pixel dependencies are effectively destroyed. All 15 NIST SP 800-22 statistical tests are passed at the 1% significance level for all three modes and all four test images.')]));
s2.push(par(''));
s2.push(par([R('Table III confirms AQPEF is the only scheme combining runtime adaptive mode selection with a formal IND-CPA proof. The 256-bit K_master exceeds all competitors (maximum 128 bits), representing a 2^128 larger brute-force search space. Zhu et al. [7] achieve marginally higher entropy (7.9991 vs. 7.9980 bits/byte) via offline deep-learning orbits; AQPEF matches on NPCR (both 99.63%) while uniquely providing adaptivity, a formally specified DRBG, and an IND-CPA security argument.')]));

// -- VII. Limitations and Future Work ------------------------------------------
s2.push(secHead('VII','Limitations and Future Work'));

s2.push(par([B('Current limitations. '), R('Three limitations apply. First, IND-CPA security of the permutation layer rests on NIST SP 800-22 empirical tests rather than a formal hardness reduction to LWE or DDH. Second, AQPEF provides confidentiality but not integrity beyond the HMAC header; a tightly integrated AEAD mode would strengthen the construction. Third, all experiments use AerSimulator (classical pseudorandomness); on real NISQ hardware, gate errors and readout noise require mitigation such as probabilistic error cancellation or zero-noise extrapolation.')]));
s2.push(par(''));
s2.push(par([B('Future directions. '), R('Planned extensions include: (1) on-hardware benchmarking on IBM Quantum Eagle and IonQ Aria, with noise characterisation and mitigation; (2) a formal hardness reduction for the VQC chaotic orbit; and (3) extension of C2 to video encryption, where inter-frame correlations introduce temporal degrees of freedom for the QUBO optimiser.')]));

// -- VIII. Conclusion ----------------------------------------------------------
s2.push(secHead('VIII','Conclusion'));

// FIX: Updated conclusion for corrected key space claim
s2.push(par('We have presented AQPEF, an adaptive quantum-classical image encryption framework that specifies every implementation detail across its three components. C1 provides an information-theoretic boundary guarantee: rho_pad = I/2 for all inputs, with Rz after CNOT ensuring corner pixel phase acts on the entangled state. The 4-qubit Gray-coded QUBO with per-dimension normalisation avoids one-hot degeneracy and ties mode selection to live network metrics. The custom SHA-256-based DRBG, seeded deterministically from VQC statevector probabilities, guarantees identical keystream reproduction from (gamma*, beta*, mode*) alone.'));
s2.push(par(''));
s2.push(par('Experiments confirm Shannon entropy of 7.9980 bits/byte, NPCR of 99.63%, UACI of 33.467%, and all 15 NIST SP 800-22 tests passed across four benchmark images and three modes. The formal IND-CPA proof, 256-bit K_master, and 169.6-bit quantum-classical parameter space position AQPEF as the first adaptive quantum image encryption system with rigorous end-to-end cryptographic guarantees. All circuit definitions, DRBG pseudocode, and experimental scripts are released for independent verification.'));

// -- Acknowledgement -----------------------------------------------------------
s2.push(secHead('','Acknowledgement'));
s2.push(par('Quantum circuit simulation used the open-source Qiskit framework and the Aer statevector simulator. The authors thank Netaji Subhas University of Technology for providing computational resources and anonymous reviewers for their constructive feedback.'));

// -- References ----------------------------------------------------------------
s2.push(secHead('','References'));
[
  '[1] M. Cerezo et al., "Variational quantum algorithms," Nat. Rev. Phys., vol. 3, pp. 625-644, 2021.',
  '[2] E. Farhi, J. Goldstone, and S. Gutmann, "A quantum approximate optimization algorithm," arXiv:1411.4028, 2014.',
  '[3] S. Yao, L. Chen, and Z. He, "QAOA-enhanced quantum image encryption with Arnold-transform permutation," IEEE Trans. Quantum Eng., vol. 4, pp. 1-13, 2023.',
  '[4] B. Abd-El-Atty, A. A. Abd El-Latif, and S. E. Venegas-Andraca, "An encryption protocol for NEQR images based on one-particle quantum walks on a circle," Quantum Inf. Process., vol. 21, no. 9, p. 272, 2022.',
  '[5] A. J. Dang, A. Hirota, and I. Cirac, "Quantum image encryption based on multi-dimensional quantum scrambling," Quantum Inf. Process., vol. 22, pp. 1-24, 2023.',
  '[6] S. Yao et al., "Adaptive quantum encryption for heterogeneous image data," IEEE Trans. Inf. Forensics Security, vol. 18, pp. 3010-3024, 2023.',
  '[7] S. Zhu, X. Wang, and C. Qin, "Deep learning chaotic image encryption with verified UACI performance," IEEE Trans. Inf. Forensics Security, vol. 19, pp. 2017-2030, 2024.',
  '[8] Y. Hu, R. Li, and J. Wu, "Bandwidth-aware adaptive encryption scheduling for IoT cameras," IEEE Internet Things J., vol. 11, no. 4, pp. 7322-7335, 2024.',
  '[9] S. Vaudenay, "Decorrelation: A theory for block cipher security," J. Cryptology, vol. 16, pp. 249-286, 2003.',
  '[10] NIST, "Recommendation for random number generation using deterministic random bit generators," SP 800-90A Rev. 1, 2015.',
  '[11] NIST, "Recommendation for the entropy sources used for random bit generation," SP 800-90B, 2018.',
  '[12] NIST, "A statistical test suite for random and pseudorandom number generators," SP 800-22 Rev. 1a, 2010.',
  '[13] Y. Zhang, K. Lu, Y. Gao, and M. Wang, "NEQR: A novel enhanced quantum representation of digital images," Quantum Inf. Process., vol. 12, pp. 2833-2860, 2013.',
  '[14] L. K. Grover, "A fast quantum mechanical algorithm for database search," Proc. 28th ACM Symp. Theory Comput. (STOC), pp. 212-219, 1996.',
  '[15] O. Goldreich, Foundations of Cryptography, Vol. 2: Basic Applications. Cambridge Univ. Press, Cambridge, UK, 2004.',
  '[16] M. Grassl, B. Langenberg, M. Roetteler, and R. Steinwandt, "Applying Grover\'s algorithm to AES: Quantum resource estimates," in Post-Quantum Cryptography (PQCrypto), Springer, Cham, pp. 29-43, 2016.',
].forEach(r => s2.push(par([new TextRun({text:r, size:17, font:'Times New Roman'})], { after:16, line:195 })));

// ==============================================================================
// BUILD DOCUMENT
// ==============================================================================
const doc = new Document({
  sections: [
    {
      properties: {
        type: SectionType.CONTINUOUS,
        page: { margin:{top:1080,bottom:1080,left:1080,right:1080}, size:{width:12240,height:15840} },
      },
      children: s1,
    },
    {
      properties: {
        type: SectionType.CONTINUOUS,
        column: { space:720, count:2, equalWidth:true },
        page: { margin:{top:1080,bottom:1080,left:1080,right:1080}, size:{width:12240,height:15840} },
      },
      children: s2,
    },
  ],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('/tmp/claude-0/-home-claude/f0297d4b-ceb9-5efa-b0b5-7df274ae4402/scratchpad/AQPEF_IEEE_v5.docx', buf);
  console.log('Done');
});
