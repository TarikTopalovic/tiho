import { expect, it } from 'vitest'
import { addPdv, eurToKm, fmt, loan, parseNum, takeOutPdv } from '../src/covers/calcMath'

it('loan: 10.000 KM at 6 % for 60 months', () => {
  const l = loan(10000, 6, 60)
  expect(fmt(l.pay)).toBe('193,33')
  expect(l.rows).toHaveLength(6)
  expect(l.total - 10000).toBeCloseTo(l.interest, 6)
  expect(fmt(loan(1200, 0, 12).pay)).toBe('100,00')
})
it('PDV both ways', () => {
  expect(addPdv(100).gross).toBeCloseTo(117, 9)
  expect(takeOutPdv(117).net).toBeCloseTo(100, 9)
})
it('100 EUR is 195,58 KM', () => expect(fmt(eurToKm(100))).toBe('195,58'))
it('reads a comma or a dot alike', () => {
  expect(parseNum('1.234,5')).toBe(1234.5)
  expect(parseNum('1234.5')).toBe(1234.5)
  expect(parseNum('1234,5')).toBe(1234.5)
  expect(parseNum('10.000')).toBe(10000)
  expect(parseNum('0.125')).toBe(0.125)
  expect(parseNum('abc')).toBeNaN()
  expect(fmt(1234.5)).toBe('1.234,50')
})
