export class TerminalNumberPool {
	private readonly usedNumbers = new Set<number>();

	public acquire(): number {
		let candidate = 1;
		while (this.usedNumbers.has(candidate)) {
			candidate++;
		}

		this.usedNumbers.add(candidate);
		return candidate;
	}

	public release(terminalNumber: number): void {
		this.usedNumbers.delete(terminalNumber);
	}
}
