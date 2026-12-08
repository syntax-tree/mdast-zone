/**
 * @import {Root} from 'mdast'
 */

import assert from 'node:assert/strict'
import {zone} from 'mdast-zone'

/**
 * @param {Root} tree
 */
export default function assertion(tree) {
  let count = 0

  zone(tree, 'foo', function (start, nodes, end, info) {
    assert.equal(info.attributes, 'bar=42 enabled baz="qux"')
    assert.deepEqual(info.parameters, {bar: 42, enabled: true, baz: 'qux'})
    count++
  })

  assert.equal(count, 1, 'expected handle to be called')
}
