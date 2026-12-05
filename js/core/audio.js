// ===== Áudio: bipes 8-bit via Web Audio =====
const vibrate = (ms) => { try { navigator.vibrate && navigator.vibrate(ms) } catch (e) {} };
const A = {
            c: null, init() { try { if (!this.c) this.c = new (window.AudioContext || window.webkitAudioContext)(); if (this.c.state == 'suspended') this.c.resume() } catch (e) { } },
            b(f, d = .06, t = 'square', v = .04) { try { if (!this.c) return; const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = t; o.frequency.value = f; g.gain.setValueAtTime(v, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + d); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d) } catch (e) { } },
            ok() { this.b(660, .08); setTimeout(() => this.b(990, .12), 80); vibrate(50) }, step() { this.b(110, .04, 'triangle', .06) }, txt() { this.b(480 + Math.random() * 120, .03) }, bad() { this.b(150, .2, 'sawtooth'); vibrate(100) }, bump() { this.b(95, .06, 'triangle', .06); vibrate(30) }, door() { this.b(300, .08, 'triangle', .05); setTimeout(() => this.b(450, .12, 'triangle', .05), 70); vibrate([30,50,30]) }, arp() { [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => this.b(f, .12), i * 70)); vibrate([50,30,50,30,50]) }, pop() { this.b(1100, .05, 'triangle', .04); vibrate(20) }
        };
