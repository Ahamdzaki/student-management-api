// Change 'import' to 'require'
import  {calculateTip} from '../math.js';

test('should calculate total with tip', () => {
    const total = calculateTip(10, .3)
    expect(total).toBe(13);
})

test('should calcalate total with default tip', () => {
    const total = calculateTip(10)
    expect(total).toBe(12);
})
